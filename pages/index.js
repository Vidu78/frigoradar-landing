// pages/index.js
import SEO from "../components/SEO";

const softwareAppJsonLd = {
  "@context": "https://schema.org", "@type": "SoftwareApplication", name: "FrigoRadar",
  applicationCategory: "LifestyleApplication", operatingSystem: "iOS, Android",
  description: "App per gestire il frigo: scanner barcode, avvisi sulle scadenze, lista della spesa. Foto AI e ricette d'ispirazione regionale italiana con l'abbonamento PRO.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
};

export default function Home() {
  return (
    <>
      <SEO title="FrigoRadar — App per gestire scadenze e sprechi alimentari" description="Scansiona i prodotti del frigo con foto AI o barcode, ricevi notifiche prima della scadenza e scopri ricette italiane con quello che hai già in casa." path="/" jsonLd={softwareAppJsonLd} />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui" }}>
        <h1>Il tuo frigo, sempre sotto controllo</h1>
        <p>FrigoRadar ti avvisa prima che i prodotti scadano. Con PRO riconosce i prodotti da una foto e ti suggerisce ricette italiane con quello che hai già in casa.</p>
        <h2>Come funziona</h2>
        <ul>
          <li>Scansiona il codice a barre, oppure con PRO scatta una foto: l'AI riconosce il prodotto</li>
          <li>Ricevi un avviso prima che i prodotti scadano</li>
          <li>Con PRO trova ricette d'ispirazione regionale italiana in base a cosa hai nel frigo</li>
          <li>La lista della spesa ti suggerisce i prodotti che hai finito</li>
        </ul>
        <a href="https://app.frigoradar.it" style={{ display: "inline-block", padding: "14px 28px", background: "#2ECC71", color: "#0B3D3B", borderRadius: 12, fontWeight: 700, textDecoration: "none", marginTop: 24 }}>Prova gratis per 7 giorni</a>
        <h2 style={{ marginTop: 48 }}>Perché ridurre gli sprechi alimentari conta</h2>
        <p>Ogni anno le famiglie italiane buttano cibo ancora buono solo perché dimenticano cosa hanno in frigo. FrigoRadar risolve il problema con promemoria intelligenti e ricette pensate apposta per consumare quello che stai per perdere.</p>
      </main>
    </>
  );
}
