// Future URL keyword rule (2026-12-15, Luu): every new page slug must carry
// "door" plus its truthful type keyword (pivot / aluminum / steel /
// thermal-break / ventilation / double / arched / armored ...), e.g.
// pz-05-modern-pivot-front-door, ht-01-thermal-break-aluminum-front-door-with-glass.
// Model code stays first. Structural exceptions only: /, /about, /products,
// /blog, /inquiry, /daily, /inspiration, /guides and the YouTube short
// aliases /steel, /aluminum, /thermal-break (their destinations carry door).
// Renaming a live URL requires a one-hop permanent (308) redirect in
// next.config.mjs plus internal-link/canonical/schema/sitemap/llms.txt sweep
// in the same deploy. Run: npm run check:urls
import { readdirSync, readFileSync } from "node:fs";

const bad = [];
const check = (slug, where) => {
  if (slug && !slug.includes("door")) bad.push(`${where}: ${slug}`);
};
for (const dir of ["app/blog", "app/products"]) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.isDirectory() && name.name !== "[slug]") check(name.name, dir);
  }
}
for (const file of ["lib/data.js", "lib/planningDesigns.js"]) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/"slug":\s*"([^"]+)"/g)) check(m[1], file);
  for (const m of text.matchAll(/href:\s*"\/(?:blog|products|door-designs)\/([^"/]+)"/g)) check(m[1], file);
}
if (bad.length) {
  console.error("URL keyword rule violated (slug must contain 'door' + type keyword):\n" + bad.join("\n"));
  process.exit(1);
}
console.log("URL keyword rule OK: all product/blog/design slugs contain 'door'.");
