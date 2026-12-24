"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LeadChatBot from "@/components/LeadChatBot";
import { trackEvent } from "@/lib/analytics";
import { productCategories } from "@/lib/data";
const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/inspiration", label: "Inspiration" },
  { href: "/inquiry", label: "Inquiry" },
  { href: "/daily", label: "Daily Works" },
  { href: "/blog", label: "Blog" }
];

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeNavigation = () => {
    setMenuOpen(false);
    setProductsOpen(false);
  };

  useEffect(() => {
    const openContact = () => setContactOpen(true);

    window.addEventListener("jmrhome:open-contact", openContact);
    return () => window.removeEventListener("jmrhome:open-contact", openContact);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <Link href="/" className="logo">
            JMR <span style={{ fontWeight: 300 }}>Habitat</span>
          </Link>
          <button
            className="menu-btn"
            onClick={() => {
              setMenuOpen((value) => !value);
              setProductsOpen(false);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <i className="fas fa-bars" />
          </button>
          <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
            {navItems.map((item) => {
              if (item.href === "/products") {
                return (
                  <li className={`nav-dropdown ${productsOpen ? "open" : ""}`} key={item.href}>
                    <button
                      type="button"
                      className={`nav-dropdown-toggle ${(isActive(item.href) || isActive("/door-designs")) ? "active" : ""}`}
                      onClick={() => setProductsOpen((value) => !value)}
                      aria-expanded={productsOpen}
                    >
                      {item.label}
                      <i className="fas fa-chevron-down" />
                    </button>
                    <div className="nav-dropdown-menu">
                      <Link href="/products" className={pathname === "/products" ? "active" : ""} onClick={closeNavigation}>
                        Browse by Category
                      </Link>
                      {productCategories
                        .filter((category) => category.href)
                        .map((category) => (
                          <Link
                            href={category.href}
                            className={pathname === category.href ? "active" : ""}
                            key={category.slug}
                            onClick={closeNavigation}
                          >
                            {category.title}
                          </Link>
                        ))}
                      <div className="nav-all-designs-wrap">
                        <Link
                          href="/door-designs"
                          className={`nav-all-designs ${isActive("/door-designs") ? "active" : ""}`}
                          onClick={closeNavigation}
                        >
                          <span className="nav-all-designs-title">Not sure where to start?</span>
                          <span className="nav-all-designs-link">See all our door designs <span aria-hidden="true">→</span></span>
                          <span className="nav-all-designs-note">Compare every style in one place.</span>
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link href={item.href} className={isActive(item.href) ? "active" : ""} onClick={closeNavigation}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {children}

      <footer className="footer">
        <div className="container footer-grid">
          <section className="footer-brand">
            <Link href="/" className="footer-logo">JMR <span>Habitat</span></Link>
            <p className="footer-tagline">Entrance Door Manufacturer · Factory Direct</p>
            <p className="footer-intro">We manufacture custom steel, aluminum, armored and pivot entrance doors in Wuyi, China, supplying homeowners, builders, architects and project buyers in 30+ countries since 2012.</p>
            <div className="footer-badges"><span>ISO 9001</span><span>ISO 45001</span><span>Since 2012</span></div>
            <div className="footer-contact-card">
              <div><i className="fas fa-building" /><div><small>Company</small><strong>Jinhua Jumeirah Smart Home Co., Ltd.</strong></div></div>
              <div><i className="fas fa-location-dot" /><div><small>Factory Address</small><strong>No. 3 Yulan Road, Wuyi, Jinhua, Zhejiang, China 321200</strong></div></div>
              <div><i className="fab fa-whatsapp" /><div><small>WhatsApp</small><strong><a href="https://wa.me/8618767505685" target="_blank" rel="noopener noreferrer">+86 187 6750 5685</a></strong></div></div>
              <div><i className="fas fa-envelope" /><div><small>Email</small><strong><button type="button" className="footer-email-button" onClick={() => setContactOpen(true)} aria-label="Email JMR Habitat at info@jmrhabitat.com">info@jmrhabitat.com</button></strong></div></div>
            </div>
            <div className="social-icons">
              <a href="https://www.facebook.com/profile.php?id=61589389575097" target="_blank" rel="noopener noreferrer" aria-label="JMR Habitat on Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="https://www.linkedin.com/in/huansteels" target="_blank" rel="noopener noreferrer" aria-label="JMR Habitat on LinkedIn"><i className="fab fa-linkedin-in" /></a>
              <a href="https://www.youtube.com/@JMRHabitat" target="_blank" rel="noopener noreferrer" aria-label="JMR Habitat on YouTube"><i className="fab fa-youtube" /></a>
            </div>
          </section>

          <nav className="footer-column" aria-label="Products">
            <h3>Products</h3>
            <ul>
              <li><Link href="/products/pivot-doors">Pivot Front Doors</Link></li>
              <li><Link href="/products/modern-aluminum-front-doors">Modern Aluminum Front Doors</Link></li>
              <li><Link href="/products/steel-entry-doors">Steel Entry Doors</Link></li>
              <li><Link href="/products/steel-core-armored-doors">Steel-Core Armored Doors</Link></li>
              <li><Link href="/products/thermal-break-aluminum-doors">Thermal Break Aluminum Doors</Link></li>
              <li><Link href="/products/front-doors-with-glass-and-sidelights">Front Doors with Glass &amp; Sidelights</Link></li>
              <li><Link href="/products/double-entry-doors">Double Entry Doors</Link></li>
              <li><Link href="/products/black-front-doors">Black Front Doors</Link></li>
              <li><Link href="/products/arched-front-doors">Arched Front Doors</Link></li>
              <li><Link href="/products/ventilation-doors">Ventilation Doors</Link></li>
              <li><Link href="/products/fire-rated-doors">Fire-Rated Doors</Link></li>
              <li><Link href="/door-designs">All Door Designs</Link></li>
            </ul>
          </nav>

          <nav className="footer-column" aria-label="B2B solutions">
            <h3>B2B Solutions</h3>
            <ul>
              <li><Link href="/inquiry">Request a Quote</Link></li>
              <li><Link href="/blog/how-to-audit-an-oem-entry-door-manufacturer-in-china">OEM Manufacturer Audit</Link></li>
              <li><Link href="/blog/custom-front-door-lead-time">Production &amp; Lead Time</Link></li>
              <li><Link href="/blog/custom-front-door-cost-factors">Custom Door Cost Factors</Link></li>
              <li><Link href="/blog/aluminum-pivot-door-manufacturer-china">Aluminum Pivot Door Factory</Link></li>
              <li><Link href="/blog/steel-entrance-door-manufacturer-china">Steel Entrance Door Factory</Link></li>
              <li><Link href="/guides">Entrance Door Guides</Link></li>
              <li><Link href="/inspiration">Door Inspiration</Link></li>
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li><Link href="/about">About JMR Habitat</Link></li>
              <li><Link href="/entrance-door-certificates">Certificates</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/door-designs">Door Designs</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/daily">Daily Builds</Link></li>
              <li><Link href="/inquiry">Contact Us</Link></li>
            </ul>
          </nav>

          <section className="footer-column footer-legal">
            <h3>Legal</h3>
            <ul>
              <li><Link href="/privacy-policy"><i className="fas fa-lock" /> Privacy Policy</Link></li>
              <li><Link href="/terms-of-service"><i className="fas fa-file-lines" /> Terms of Service</Link></li>
              <li><Link href="/disclaimer"><i className="fas fa-triangle-exclamation" /> Disclaimer</Link></li>
              <li><Link href="/refund-policy"><i className="fas fa-rotate-left" /> Refund Policy</Link></li>
              <li><button type="button" className="footer-cookie-button" onClick={() => window.dispatchEvent(new Event("jmrhome:open-cookie-settings"))}><i className="fas fa-cookie-bite" /> Cookie Settings</button></li>
            </ul>
            <div className="footer-inquiry-box">
              <h4>Planning an entrance door project?</h4>
              <p>Send your opening size, preferred material, finish and destination. We will confirm the configuration and production plan before quotation.</p>
              <Link href="/inquiry" className="footer-inquiry-link"><span>Start an inquiry</span><b aria-hidden="true">→</b></Link>
              <small>MOQ: 1 door for pivot, double, thermal-break and aluminum designs; single steel 5, armored 3, fire-rated 8, ventilation 5.</small>
            </div>
          </section>
        </div>

        <div className="footer-trust">
          <div className="container footer-trust-grid">
            <div><i className="fas fa-industry" /><p><strong>Factory Direct</strong><span>15,000 m² factory in Wuyi, Zhejiang</span></p></div>
            <div><i className="fas fa-pen-ruler" /><p><strong>Custom Built</strong><span>Size, finish, glass and hardware to drawing</span></p></div>
            <div><i className="fas fa-circle-check" /><p><strong>Drawing Approval</strong><span>Production starts after signed confirmation</span></p></div>
            <div><i className="fas fa-camera" /><p><strong>QC Photo &amp; Video</strong><span>Checked and confirmed before shipment</span></p></div>
            <div><i className="fas fa-ship" /><p><strong>Export Support</strong><span>Project orders shipped from Ningbo Port</span></p></div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; 2026 JMR Habitat · Jinhua Jumeirah Smart Home Co., Ltd. · Custom Entrance Door Manufacturer in China</p>
          <p><Link href="/privacy-policy">Privacy Policy</Link><span aria-hidden="true"> / </span><Link href="/terms-of-service">Terms of Service</Link></p>
        </div>
      </footer>

      <a
        href="https://wa.me/8618767505685?text=Hello%20JMR%20Habitat%20-%20I%27m%20interested%20in%20your%20custom%20doors"
        target="_blank"
        className="whatsapp-float"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
        onClick={() =>
          trackEvent("whatsapp_click", {
            event_category: "contact",
            event_label: "floating_whatsapp"
          })
        }
      >
        <i className="fab fa-whatsapp" />
      </a>

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? "show" : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <i className="fas fa-arrow-up" />
      </button>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <LeadChatBot />
    </>
  );
}

function ContactModal({ open, onClose }) {
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    setSending(true);

    try {
      const name = String(form.get("name") || "").trim();
      const email = String(form.get("email") || "").trim();
      const rawMessage = form.get("message") || "";
      const message = [
        name ? `Name: ${name}` : "",
        email ? `Email: ${email}` : "",
        rawMessage
      ]
        .filter(Boolean)
        .join("\n\n");

      const response = await fetch("/api/lead-notify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          contact: email,
          message,
          source: "website_contact_form"
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent("generate_lead", {
          event_category: "contact",
          event_label: "contact_form"
        });

        alert("Thank you! Your message has been sent.");
        formElement.reset();
        onClose();
      } else {
        alert(result.error || result.result?.error?.message || "Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    } finally {
      setSending(false);
    }
  }

  if (!open) return null;

  return (
    <div className="modal" style={{ display: "flex" }} onClick={onClose}>
      <div className="modal-content" onClick={(event) => event.stopPropagation()}>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Contact Us</h3>
          <div className="form-group">
            <label>Name</label>
            <input name="name" type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" placeholder="your@email.com" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea name="message" placeholder="How can we help?" required />
          </div>
          <button type="submit" className="submit-btn" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
        <button className="close-modal close-modal-btn" onClick={onClose} aria-label="Close contact form">
          &times;
        </button>
      </div>
    </div>
  );
}
