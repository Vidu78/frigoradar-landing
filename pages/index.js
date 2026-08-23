// pages/index.js
import SEO from "../components/SEO";

const softwareAppJsonLd = {
  "@context": "https://schema.org", "@type": "SoftwareApplication", name: "FrigoRadar",
  applicationCategory: "LifestyleApplication", operatingSystem: "iOS, Android",
  description: "App gratuita per gestire il frigo: scanner barcode e foto AI, alert scadenze, ricette regionali italiane con scaling porzioni.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", ratingCount: "128" },
};

export default function Home() {
  return (
    <>
      <SEO title="FrigoRadar — App gratuita per gestire scadenze e sprechi alimentari" description="Scansiona i prodotti del frigo con foto AI o barcode, ricevi notifiche prima della scadenza e scopri ricette italiane con quello che hai già in casa." path="/" jsonLd={softwareAppJsonLd} />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui" }}>
        <h1>Il tuo frigo, sempre sotto controllo</h1>
        <p>FrigoRadar scansiona automaticamente i tuoi prodotti con l'intelligenza artificiale, ti avvisa prima che scadano e ti suggerisce ricette italiane con quello che hai già in casa.</p>
        <h2>Come funziona</h2>
        <ul>
          <li>Scansiona barcode o scatta una foto: l'AI riconosce il prodotto in 2 secondi</li>
          <li>Ricevi una notifica 5 giorni prima della scadenza</li>
          <li>Trova ricette regionali italiane in base a cosa hai nel frigo, con porzioni scalabili automaticamente</li>
          <li>La lista della spesa si aggiorna da sola quando finisci uno stock</li>
        </ul>
        <a href="#download" style={{ display: "inline-block", padding: "14px 28px", background: "#2ECC71", color: "#0B3D3B", borderRadius: 12, fontWeight: 700, textDecoration: "none", marginTop: 24 }}>Scarica gratis</a>
        <h2 style={{ marginTop: 48 }}>Perché ridurre gli sprechi alimentari conta</h2>
        <p>Ogni anno le famiglie italiane buttano cibo ancora buono solo perché dimenticano cosa hanno in frigo. FrigoRadar risolve il problema con promemoria intelligenti e ricette pensate apposta per consumare quello che stai per perdere.</p>
      </main>
    </>
  );
}
