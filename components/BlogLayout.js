// components/BlogLayout.js
import SEO from "./SEO";

export default function BlogLayout({ title, description, path, publishDate, children }) {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: title, datePublished: publishDate,
    author: { "@type": "Organization", name: "FrigoRadar" }, publisher: { "@type": "Organization", name: "FrigoRadar" },
  };
  return (
    <>
      <SEO title={`${title} — Blog FrigoRadar`} description={description} path={path} jsonLd={jsonLd} />
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui", lineHeight: 1.7 }}>
        <a href="/blog" style={{ color: "#2ECC71", fontSize: 14 }}>&larr; Torna al blog</a>
        <h1 style={{ marginTop: 16 }}>{title}</h1>
        <p style={{ color: "#888", fontSize: 13 }}>{new Date(publishDate).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</p>
        {children}
      </main>
    </>
  );
}
