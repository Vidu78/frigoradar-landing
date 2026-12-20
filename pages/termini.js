// pages/termini.js
import SEO from "../components/SEO";


export default function Termini() {
  return (
    <>
      <SEO title="Termini di Servizio — FrigoRadar" description="Condizioni d'uso dell'app FrigoRadar e condizioni di vendita dell'abbonamento PRO." path="/termini" />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui", lineHeight: 1.6 }}>
        <h1>Termini di Servizio</h1>
        <p>Ultimo aggiornamento: 20 dicembre 2026</p>

        <h2>Chi fornisce il servizio</h2>
        <p>
          FrigoRadar è fornito da Vincenzo Durante, persona fisica, residente in Via Fiume 9/c, 70015 Noci (BA).
          Codice fiscale: DRNVCN78T22F915N.
          Contatti: <a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a>.
        </p>

        <h2>Accettazione dei termini</h2>
        <p>Utilizzando FrigoRadar accetti questi termini.</p>

        <h2>Descrizione del servizio</h2>
        <p>FrigoRadar è un'app per la gestione dell'inventario alimentare domestico, disponibile su <a href="https://app.frigoradar.it">app.frigoradar.it</a>. Per usarla sul web serve l'abbonamento PRO a pagamento, dopo una prova gratuita di 7 giorni.</p>
        <p>Le funzioni che usano l'intelligenza artificiale (riconoscimento da foto e da scontrino, ricette) sono disponibili solo con l'abbonamento PRO. Nelle app per iPhone e Android, finché non sarà possibile abbonarsi dall'app, restano gratuite le funzioni senza intelligenza artificiale.</p>

        <h2>Prova gratuita di 7 giorni</h2>
        <p>Ogni nuovo account sull'app web riceve 7 giorni di prova gratuita di tutte le funzioni, tranne quelle con intelligenza artificiale. La prova non richiede carta di pagamento, finisce da sola e non si trasforma in un abbonamento. Finita la prova, per continuare a usare l'app web serve l'abbonamento PRO: i tuoi dati restano salvati e dal profilo puoi sempre esportarli o eliminare l'account.</p>

        <h2>Abbonamento PRO: prezzi e pagamento</h2>
        <ul>
          <li>Mensile: 4,99 € al mese.</li>
          <li>Annuale: 39,99 € all'anno.</li>
        </ul>
        <p>Il prezzo indicato è il totale che paghi per ogni periodo: non vengono aggiunti altri costi.</p>
        <p>L'abbonamento si acquista da <a href="https://app.frigoradar.it">app.frigoradar.it</a>. Il pagamento è gestito da Stripe: i dati della carta non passano dai nostri server.</p>

        <h2>Rinnovo automatico e disdetta</h2>
        <p>L'abbonamento si rinnova automaticamente allo stesso prezzo e per lo stesso periodo (un mese o un anno) finché non lo disdici. Puoi disdirlo in qualsiasi momento dall'app, alla voce «Gestisci abbonamento», che apre il portale di Stripe. La disdetta ha effetto alla fine del periodo già pagato: fino ad allora resti PRO e non ci sono altri addebiti. Salvo quanto previsto per il diritto di recesso, non sono previsti rimborsi parziali per periodi già iniziati. Se elimini l'account, l'abbonamento viene disdetto.</p>

        <h2>Diritto di recesso</h2>
        <p>Se sei un consumatore, hai diritto di recedere dall'abbonamento PRO entro 14 giorni dalla sottoscrizione, senza dover dare alcuna motivazione, come previsto dal Codice del Consumo (D.Lgs. 206/2005).</p>
        <p>L'abbonamento PRO si attiva subito dopo il pagamento: sottoscrivendolo chiedi espressamente che il servizio inizi durante il periodo di recesso. Se recedi entro i 14 giorni, ti rimborsiamo quanto pagato meno l'importo proporzionale al periodo di servizio già fruito fino alla tua comunicazione di recesso. Il rimborso avviene entro 14 giorni dalla comunicazione, con lo stesso mezzo di pagamento usato per l'acquisto, senza costi per te.</p>
        <p>Per esercitare il recesso invia una dichiarazione esplicita a <a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a>, indicando l'email del tuo account FrigoRadar. Puoi usare questo modulo tipo, ma non è obbligatorio:</p>
        <blockquote style={{ margin: "0 0 16px", padding: "12px 16px", borderLeft: "4px solid #2ECC71", background: "#F5F7F7" }}>
          Destinatario: Vincenzo Durante, info@vincenzodurante.it<br />
          Con la presente notifico il recesso dal mio contratto di abbonamento FrigoRadar PRO.<br />
          Sottoscritto il: ____ · Nome e cognome: ____ · Email dell'account: ____<br />
          Data: ____
        </blockquote>
        <p>Il recesso è diverso dalla disdetta: la disdetta del rinnovo si fa in qualsiasi momento da «Gestisci abbonamento» (portale Stripe) e ferma i rinnovi successivi, senza rimborso del periodo in corso.</p>

        <h2>Limitazioni di responsabilità</h2>
        <p>Le date di scadenza suggerite dall'AI sono stime indicative e non sostituiscono il giudizio personale sulla sicurezza alimentare. Le ricette e le immagini generate dall'AI sono solo indicative. I prezzi delle offerte provengono dai volantini dei supermercati e possono cambiare: verifica in negozio.</p>

        <h2>Account utente</h2>
        <p>Sei responsabile della sicurezza delle tue credenziali di accesso.</p>

        <h2>Uso corretto</h2>
        <p>È vietato caricare contenuti offensivi o tentare di sovraccaricare i nostri sistemi (rate limiting attivo).</p>

        <h2>Legge applicabile e foro</h2>
        <p>Si applica la legge italiana. Se sei un consumatore, per le controversie è competente il giudice del luogo in cui risiedi o hai domicilio.</p>

        <h2>Contatti</h2>
        <p><a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a></p>
      </main>
    </>
  );
}
