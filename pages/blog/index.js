// pages/blog/index.js
import SEO from "../../components/SEO";

const posts = [
  { slug: "ridurre-sprechi-alimentari", title: "5 modi pratici per ridurre gli sprechi alimentari in casa", excerpt: "Consigli concreti per non buttare più cibo ancora buono.", date: "2026-08-10" },
  { slug: "scadenza-vs-tmc", title: "Data di scadenza e TMC: qual è la differenza reale?", excerpt: "Come leggere le etichette senza sprecare cibo per errore.", date: "2026-08-03" },
  { slug: "conservazione-verdure-frigo", title: "Come conservare le verdure in frigo perché durino più a lungo", excerpt: "La guida completa reparto per reparto.", date: "2026-07-27" },
];

export default function BlogIndex() {
  return (
    <>
      <SEO title="Blog — Consigli su sprechi alimentari e conservazione | FrigoRadar" description="Articoli pratici su come ridurre gli sprechi alimentari, leggere le scadenze correttamente e conservare il cibo più a lungo." path="/blog" />
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui" }}>
        <h1>Blog FrigoRadar</h1>
        <p>Consigli pratici per sprecare meno cibo e gestire meglio la spesa di casa.</p>
        {posts.map((p) => (
          <article key={p.slug} style={{ marginTop: 28, borderTop: "1px solid #eee", paddingTop: 20 }}>
            <a href={`/blog/${p.slug}`} style={{ textDecoration: "none", color: "#0B3D3B" }}><h2 style={{ marginBottom: 4 }}>{p.title}</h2></a>
            <p style={{ color: "#888", fontSize: 13 }}>{new Date(p.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</p>
            <p>{p.excerpt}</p>
          </article>
        ))}
      </main>
    </>
  );
}
