// pages/termini.js
import SEO from "../components/SEO";

export default function Termini() {
  return (
    <>
      <SEO title="Termini di Servizio — FrigoRadar" description="Condizioni d'uso dell'app FrigoRadar." path="/termini" />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui", lineHeight: 1.6 }}>
        <h1>Termini di Servizio</h1>
        <p>Ultimo aggiornamento: 23 agosto 2026</p>
        <h2>Accettazione dei termini</h2>
        <p>Utilizzando FrigoRadar accetti questi termini.</p>
        <h2>Descrizione del servizio</h2>
        <p>FrigoRadar è un'app per la gestione dell'inventario alimentare domestico, con piano Free e piano PRO a pagamento (4,99€/mese, addebito ricorrente gestito da Stripe, annullabile in qualsiasi momento).</p>
        <h2>Limitazioni di responsabilità</h2>
        <p>Le date di scadenza suggerite dall'AI sono stime indicative e non sostituiscono il giudizio personale sulla sicurezza alimentare.</p>
        <h2>Abbonamento PRO</h2>
        <p>L'abbonamento si rinnova automaticamente ogni mese salvo cancellazione. La cancellazione ha effetto alla fine del periodo di fatturazione corrente, nessun rimborso parziale è previsto per periodi già iniziati.</p>
        <h2>Account utente</h2>
        <p>Sei responsabile della sicurezza delle tue credenziali di accesso.</p>
        <h2>Uso corretto</h2>
        <p>È vietato caricare contenuti offensivi o tentare di sovraccaricare i nostri sistemi (rate limiting attivo).</p>
        <h2>Contatti</h2>
        <p>legal@frigoradar.app</p>
      </main>
    </>
  );
}
