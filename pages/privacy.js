// pages/privacy.js
import SEO from "../components/SEO";


export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy — FrigoRadar" description="Come FrigoRadar raccoglie, usa e protegge i tuoi dati personali." path="/privacy" />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", lineHeight: 1.6 }}>
        <h1>Privacy Policy</h1>
        <p>Ultimo aggiornamento: 26 dicembre 2026</p>
        <h2>Titolare del trattamento</h2>
        <p>Vincenzo Durante, persona fisica, residente in Via Fiume 9/c, 70015 Noci (BA). Codice fiscale: DRNVCN78T22F915N. Contatti: <a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a>, <a href="mailto:privacy@frigoradar.it">privacy@frigoradar.it</a>.</p>
        <h2>Dati raccolti</h2>
        <p>FrigoRadar raccoglie: indirizzo email (per l'account), dati sui prodotti alimentari che inserisci nell'inventario (nome, categoria, date), foto scattate per il riconoscimento AI, e dati tecnici minimi per il funzionamento delle notifiche push.</p>
        <h2>Foto e scontrini</h2>
        <p>Le foto dei prodotti e degli scontrini che carichi vengono conservate in un archivio privato, accessibile solo al tuo account (e, per le foto dei prodotti, ai membri del frigo che hai scelto di condividere). Non sono raggiungibili da un indirizzo pubblico.</p>
        <h2>Supermercati, offerte e posizione</h2>
        <p>Se scegli i tuoi supermercati, la scelta viene salvata nel tuo account per mostrarti le offerte dei loro volantini sui prodotti della tua lista. Le offerte sono dati pubblici dei volantini e non contengono dati personali. La posizione viene chiesta solo quando tocchi "Trova i supermercati vicini": il telefono la invia al nostro server, che la arrotonda a circa 100 metri, la usa per quella sola ricerca su OpenStreetMap e non la salva. Puoi negare il permesso: il resto dell'app funziona lo stesso.</p>
        <h2>Email di promemoria sulle scadenze</h2>
        <p>Se hai prodotti che stanno per scadere, ti mandiamo un'email con l'elenco. Le email partono tramite Brevo dall'indirizzo modulo@vincenzodurante.it e contengono solo il tuo indirizzo email e i nomi dei prodotti in scadenza. Puoi smettere di riceverle in qualsiasi momento con il link di disiscrizione in fondo a ogni email.</p>
        <p>In arrivo: un riepilogo settimanale, inviato il lunedì, con gli stessi dati e lo stesso link di disiscrizione. Questa pagina verrà aggiornata quando sarà attivo.</p>
        <h2>Come usiamo i dati</h2>
        <p>I dati servono esclusivamente a far funzionare l'app: gestione inventario, invio notifiche di scadenza, email di promemoria sulle scadenze, suggerimento ricette. Non vendiamo né condividiamo i tuoi dati con terze parti per finalità pubblicitarie.</p>
        <h2>Servizi di terze parti</h2>
        <ul>
          <li><strong>Vercel</strong> (hosting di questo sito e dell'app) — riceve i dati tecnici di ogni visita, come l'indirizzo IP</li>
          <li><strong>Supabase</strong> (hosting database e autenticazione) — server nell'Unione Europea</li>
          <li><strong>Google</strong> (accesso con account Google, se lo scegli)</li>
          <li><strong>Google Gemini API</strong> (riconoscimento di foto e scontrini, ricette) — riceve le immagini e i testi da analizzare</li>
          <li><strong>Brevo</strong> (invio delle email di promemoria) — riceve solo l'indirizzo email e i nomi dei prodotti in scadenza</li>
          <li><strong>OpenStreetMap (Overpass API, server in Germania)</strong> (supermercati vicini) — riceve dal nostro server solo la posizione arrotondata a circa 100 metri, mai il tuo indirizzo IP né il tuo account</li>
          <li><strong>Open Food Facts</strong> (database prodotti) — quando scansioni un codice a barre l'app lo contatta direttamente: riceve il codice del prodotto e il tuo indirizzo IP, nessun dato dell'account</li>
          <li><strong>Pollinations</strong> (immagini illustrative delle ricette) — l'app lo contatta direttamente: riceve il titolo della ricetta e il tuo indirizzo IP</li>
          <li><strong>Stripe</strong> (pagamenti abbonamento PRO) — gestisce direttamente i dati della carta, non transitano mai dai nostri server</li>
          <li><strong>Google Analytics</strong> (statistiche di questo sito) — si attiva solo se è configurato e dopo il tuo consenso esplicito</li>
        </ul>
        <h2>Cookie e memoria del browser</h2>
        <p>Questo sito salva nel tuo browser solo la tua scelta sui cookie (voce "cookie_consent"). Se le statistiche sono attive e accetti, Google Analytics imposta i propri cookie; se rifiuti, non viene caricato nulla. Puoi cambiare idea in qualsiasi momento con il link "Preferenze cookie" in fondo a ogni pagina. L'app, dopo il primo accesso, ricorda nel browser che hai già un account (voce "frigoradar_conosciuto"), per aprirti "Accedi" invece della registrazione.</p>
        <h2>Statistiche delle visite</h2>
        <p>Su questo sito e sulla pagina di accesso dell'app aperta dal browser un nostro contatore registra pagina vista, sito di provenienza, tipo di dispositivo, secondi di permanenza, pulsante toccato e paese, regione e città approssimativi ricavati dall'indirizzo IP. Non usa cookie e non salva l'indirizzo IP: serve solo a calcolare un codice che cambia ogni giorno, per non contare due volte la stessa persona. I prodotti che tocchi nel frigo di prova restano nella pagina e non vengono inviati. Non conta nulla dentro l'app e si spegne se nel browser attivi «Non tenere traccia». Lo facciamo per nostro legittimo interesse, capire se il sito è chiaro: puoi opporti scrivendo a info@vincenzodurante.it.</p>
        <h2>I tuoi diritti (GDPR)</h2>
        <p>Puoi richiedere accesso, rettifica o cancellazione dei tuoi dati scrivendo a info@vincenzodurante.it (o a privacy@frigoradar.it), oppure eliminare l'account direttamente dalle impostazioni dell'app. Puoi anche presentare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it">garanteprivacy.it</a>).</p>
        <h2>Conservazione dati</h2>
        <p>I dati vengono conservati finché il tuo account resta attivo. Alla cancellazione, tutti i dati vengono eliminati entro 30 giorni.</p>
        <h2>Contatti</h2>
        <p><a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a> · <a href="mailto:privacy@frigoradar.it">privacy@frigoradar.it</a></p>
      </main>
    </>
  );
}
