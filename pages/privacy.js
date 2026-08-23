// pages/privacy.js
import SEO from "../components/SEO";

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy — FrigoRadar" description="Come FrigoRadar raccoglie, usa e protegge i tuoi dati personali." path="/privacy" />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui", lineHeight: 1.6 }}>
        <h1>Privacy Policy</h1>
        <p>Ultimo aggiornamento: 23 agosto 2026</p>
        <h2>Dati raccolti</h2>
        <p>FrigoRadar raccoglie: indirizzo email (per l'account), dati sui prodotti alimentari che inserisci nell'inventario (nome, categoria, date), foto scattate per il riconoscimento AI (elaborate e non conservate permanentemente sui server di terze parti), e dati tecnici minimi per il funzionamento delle notifiche push.</p>
        <h2>Come usiamo i dati</h2>
        <p>I dati servono esclusivamente a far funzionare l'app: gestione inventario, invio notifiche di scadenza, suggerimento ricette. Non vendiamo né condividiamo i tuoi dati con terze parti per finalità pubblicitarie.</p>
        <h2>Servizi di terze parti</h2>
        <ul>
          <li><strong>Supabase</strong> (hosting database e autenticazione) — server nell'Unione Europea</li>
          <li><strong>Google Gemini API</strong> (riconoscimento foto) — le immagini sono elaborate per la singola richiesta</li>
          <li><strong>Open Food Facts</strong> (database prodotti) — nessun dato personale condiviso</li>
          <li><strong>Stripe</strong> (pagamenti abbonamento PRO) — gestisce direttamente i dati della carta, non transitano mai dai nostri server</li>
          <li><strong>Google Analytics</strong> (statistiche sito web) — attivo solo dopo consenso cookie esplicito</li>
        </ul>
        <h2>I tuoi diritti (GDPR)</h2>
        <p>Puoi richiedere accesso, rettifica o cancellazione dei tuoi dati scrivendo a privacy@frigoradar.app, oppure eliminare l'account direttamente dalle impostazioni dell'app.</p>
        <h2>Conservazione dati</h2>
        <p>I dati vengono conservati finché il tuo account resta attivo. Alla cancellazione, tutti i dati vengono eliminati entro 30 giorni.</p>
        <h2>Contatti</h2>
        <p>privacy@frigoradar.app</p>
      </main>
    </>
  );
}
