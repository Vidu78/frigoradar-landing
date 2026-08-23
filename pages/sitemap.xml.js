// pages/sitemap.xml.js
const STATIC_PAGES = ["", "/come-funziona", "/ricette", "/privacy", "/termini", "/blog",
  "/blog/ridurre-sprechi-alimentari", "/blog/scadenza-vs-tmc", "/blog/conservazione-verdure-frigo"];

function generateSiteMap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${STATIC_PAGES.map((path) => `
  <url>
    <loc>https://frigoradar.app${path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${path === "" ? "1.0" : "0.7"}</priority>
  </url>`).join("")}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/xml");
  res.write(generateSiteMap());
  res.end();
  return { props: {} };
}

export default function SiteMap() { return null; }
