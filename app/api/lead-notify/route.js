import tls from "node:tls";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

function isEmail(value) {
  return /\S+@\S+\.\S+/.test(value);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function headerValue(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

function encodeSubject(subject) {
  const clean = headerValue(subject);
  // ASCII subjects stay readable; anything else uses RFC 2047 encoding.
  if (/^[\x20-\x7e]*$/.test(clean)) return clean;
  return `=?UTF-8?B?${Buffer.from(clean, "utf8").toString("base64")}?=`;
}

// Minimal SMTP client over implicit TLS (port 465), e.g. Tencent Exmail
// (WeCom Mail) smtp.exmail.qq.com. Runs on Cloudflare Workers via
// nodejs_compat node:tls. The client-specific password is read only from
// the EXMAIL_SMTP_PASSWORD environment variable / Cloudflare secret.
function sendViaSmtp({ host, port, user, pass, from, to, replyTo, subject, html }) {
  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host, port, servername: host });
    socket.setEncoding("utf8");

    let buffer = "";
    let currentLines = [];
    const responses = [];
    const waiters = [];
    let settled = false;

    const timer = setTimeout(() => {
      fail(new Error("SMTP connection timed out"));
    }, 20000);

    function fail(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        socket.destroy();
      } catch {}
      while (waiters.length) waiters.shift().reject(error);
      reject(error);
    }

    function succeed(value) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value);
    }

    socket.on("error", fail);
    socket.on("data", (chunk) => {
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, index).replace(/\r$/, "");
        buffer = buffer.slice(index + 1);
        currentLines.push(line);
        // Final line of an SMTP reply: "250 ..." (continuations are "250-...").
        if (/^\d{3}( |$)/.test(line)) {
          const response = currentLines.join("\n");
          currentLines = [];
          const waiter = waiters.shift();
          if (waiter) waiter.resolve(response);
          else responses.push(response);
        }
      }
    });

    function readResponse() {
      if (responses.length) return Promise.resolve(responses.shift());
      return new Promise((res, rej) => waiters.push({ resolve: res, reject: rej }));
    }

    async function expect(codes, label) {
      const response = await readResponse();
      const code = Number(response.slice(0, 3));
      if (!codes.includes(code)) {
        throw new Error(`SMTP ${label} failed: ${response}`);
      }
      return response;
    }

    function send(line) {
      socket.write(`${line}\r\n`);
    }

    (async () => {
      try {
        await expect([220], "greeting");
        send("EHLO jmrhabitat.com");
        await expect([250], "EHLO");
        send("AUTH LOGIN");
        await expect([334], "AUTH LOGIN");
        send(Buffer.from(user, "utf8").toString("base64"));
        await expect([334], "AUTH username");
        send(Buffer.from(pass, "utf8").toString("base64"));
        await expect([235], "AUTH password");
        send(`MAIL FROM:<${from}>`);
        await expect([250], "MAIL FROM");
        for (const recipient of to) {
          send(`RCPT TO:<${recipient}>`);
          await expect([250, 251], "RCPT TO");
        }
        send("DATA");
        await expect([354], "DATA");

        const headers = [
          `From: JMR HABITAT Leads <${from}>`,
          `To: ${to.join(", ")}`,
          ...(replyTo ? [`Reply-To: ${headerValue(replyTo)}`] : []),
          `Subject: ${encodeSubject(subject)}`,
          `Date: ${new Date().toUTCString()}`,
          "MIME-Version: 1.0",
          'Content-Type: text/html; charset="utf-8"',
          "Content-Transfer-Encoding: base64"
        ];
        const body = Buffer.from(html, "utf8")
          .toString("base64")
          .replace(/.{1,76}/g, "$&\r\n")
          .trimEnd();
        socket.write(`${headers.join("\r\n")}\r\n\r\n${body}\r\n.\r\n`);
        const queued = await expect([250], "message body");
        send("QUIT");
        socket.end();
        succeed(queued);
      } catch (error) {
        fail(error);
      }
    })();
  });
}

export async function POST(request) {
  try {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
    const smtpPassword =
      process.env.EXMAIL_SMTP_PASSWORD || process.env.SMTP_PASSWORD || "";

    if (!smtpPassword && !process.env.RESEND_API_KEY) {
      return Response.json(
        {
          success: false,
          error: "Inquiry system is not configured. Please contact us by WhatsApp or email."
        },
        { status: 500 }
      );
    }

    const lead = await request.json();

    const allowedSources = ["website_inquiry_form", "website_chatbot", "website_contact_form"];
    const source = allowedSources.includes(lead.source) ? lead.source : "website_inquiry_form";

    const email = lead.email ? String(lead.email).trim() : "";
    const whatsapp = lead.whatsapp ? String(lead.whatsapp).trim() : "";

    if (!isEmail(email) && !whatsapp) {
      return Response.json(
        {
          success: false,
          error: "Please provide a valid email address or WhatsApp number."
        },
        { status: 400 }
      );
    }

    const fileUrls = Array.isArray(lead.files)
      ? lead.files.map((file) => file.url).filter(Boolean)
      : [];

    // 1) Persist the lead to Supabase (best effort). A database failure
    // must never lose the inquiry: the email notification below is the
    // primary delivery path.
    if (supabaseUrl && supabaseAnonKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const insertPromise = supabase.from("leads").insert({
          country: lead.country || null,
          project_type: lead.project_type || null,
          email: isEmail(email) ? email : null,
          whatsapp: whatsapp || null,
          message: lead.message || null,
          file_urls: fileUrls,
          source,
          lead_score: "unrated"
        });
        const timeoutPromise = new Promise((resolve) =>
          setTimeout(() => resolve({ error: new Error("Supabase insert timed out") }), 5000)
        );
        const { error: insertError } = await Promise.race([insertPromise, timeoutPromise]);
        if (insertError) {
          console.error("Supabase insert error (continuing to email):", insertError);
        }
      } catch (insertError) {
        console.error("Supabase insert failed (continuing to email):", insertError);
      }
    }

    // 2) Send the notification email. Primary path: direct SMTP through
    // the info@ mailbox itself (Tencent Exmail / WeCom Mail), which the
    // mailbox accepts. Resend remains as fallback until SMTP delivery
    // to info@ is verified, so an inquiry is never lost.
    const fileList =
      lead.files && lead.files.length
        ? `
          <ul>
            ${lead.files
              .map(
                (file) =>
                  `<li><a href="${escapeHtml(file.url)}" target="_blank">${escapeHtml(file.name)}</a></li>`
              )
              .join("")}
          </ul>
        `
        : "<p>No files uploaded</p>";

    const sourceLabels = {
      website_contact_form: "Website Contact Form",
      website_inquiry_form: "Website Inquiry Form",
      website_chatbot: "Website Chatbot"
    };

    const subject = `New Project Inquiry - ${lead.project_type || "Website Lead"}`;
    const html = `
        <h2>New Project Inquiry</h2>

        <p><strong>Project Type:</strong> ${escapeHtml(lead.project_type || "-")}</p>

        <p><strong>Country:</strong> ${escapeHtml(lead.country || "-")}</p>

        <p><strong>Contact:</strong> ${escapeHtml(lead.contact || "-")}</p>

        <p><strong>Email:</strong> ${escapeHtml(email || "-")}</p>

        <p><strong>WhatsApp:</strong> ${escapeHtml(whatsapp || "-")}</p>

        <p><strong>Message:</strong></p>
        <p>${escapeHtml(lead.message || "-")}</p>

        <hr />

        <h3>Uploaded Files</h3>

        ${fileList}

        <hr />

        <p><strong>Source:</strong> ${sourceLabels[source]}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `;
    // Temporary dual-send until info@ delivery is verified; remove the Gmail address then.
    const recipients = ["info@jmrhabitat.com", "luuhuan018@gmail.com"];
    const replyTo = isEmail(email) ? email : undefined;

    if (smtpPassword) {
      try {
        const queued = await sendViaSmtp({
          host: process.env.EXMAIL_SMTP_HOST || "smtp.exmail.qq.com",
          port: Number(process.env.EXMAIL_SMTP_PORT || 465),
          user: process.env.EXMAIL_SMTP_USER || "info@jmrhabitat.com",
          pass: smtpPassword,
          from: "info@jmrhabitat.com",
          to: recipients,
          replyTo,
          subject,
          html
        });
        return Response.json({ success: true, provider: "smtp", result: queued });
      } catch (smtpError) {
        console.error("SMTP send failed (falling back to Resend):", smtpError);
        if (!process.env.RESEND_API_KEY) {
          return Response.json(
            { success: false, error: "Failed to send email." },
            { status: 500 }
          );
        }
      }
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: "JMR HABITAT Leads <leads@jmrhabitat.com>",
      to: recipients,
      replyTo,
      subject,
      html
    });

    if (result.error) {
      return Response.json(
        {
          success: false,
          error: result.error.message || "Failed to send email."
        },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      provider: "resend",
      result
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error.message
      },
      { status: 500 }
    );
  }
}
