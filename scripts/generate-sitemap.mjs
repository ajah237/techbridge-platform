// Generates public/sitemap.xml at build/dev time with full public routes,
// published event pages, and blog articles on the live canonical domain.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE_BASE = (
  process.env.VITE_SITE_URL || "https://techbridge-platform-seven.vercel.app"
).replace(/\/$/, "");

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL || "https://rmtusfikecejennwrkxr.supabase.co";
const SOURCE = `${SUPABASE_URL.replace(/\/$/, "")}/functions/v1/sitemap`;

const ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/events", changefreq: "daily", priority: "0.9" },
  { path: "/events/cameroon-innovation-hackathon-2026", changefreq: "weekly", priority: "0.9" },
  { path: "/events/fullstack-cloud-cybersecurity-bootcamp-yaounde", changefreq: "weekly", priority: "0.8" },
  { path: "/events/cameroon-youth-stem-robotics-workshop-2026", changefreq: "weekly", priority: "0.8" },
  { path: "/programs", changefreq: "weekly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/mentors", changefreq: "weekly", priority: "0.7" },
  { path: "/projects", changefreq: "weekly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/blog/empowering-cameroon-builders-yaounde", changefreq: "monthly", priority: "0.7" },
  { path: "/forum", changefreq: "daily", priority: "0.6" },
  { path: "/leaderboard", changefreq: "weekly", priority: "0.6" },
  { path: "/teams", changefreq: "weekly", priority: "0.6" },
  { path: "/verify", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/install", changefreq: "monthly", priority: "0.4" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
];

function staticXml() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${SITE_BASE}${r.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
  let xml;
  try {
    if (SUPABASE_URL.includes("rmtusfikecejennwrkxr")) {
      throw new Error("using canonical static sitemap");
    }
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch(SOURCE, { signal: ctl.signal });
    clearTimeout(t);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    xml = await res.text();
    if (!xml.includes("<urlset")) throw new Error("invalid sitemap body");
  } catch {
    xml = staticXml();
  }
  writeFileSync(resolve("public/sitemap.xml"), xml);
  console.log(`[sitemap] wrote public/sitemap.xml (${xml.length} bytes)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(0);
});
