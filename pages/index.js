// pages/index.js
import SEO from "../components/SEO";
import FrigoProva from "../components/FrigoProva";
import s from "../components/Landing.module.css";

const REGISTRATI = "https://app.frigoradar.it/auth?registrati=1";
const APP_STORE = "https://apps.apple.com/it/app/frigoradar-scadenze-cibo/id6817037837";

const softwareAppJsonLd = {
  "@context": "https://schema.org", "@type": "SoftwareApplication", name: "FrigoRadar",
  applicationCategory: "LifestyleApplication", operatingSystem: "iOS, Web",
  description: "App per gestire il frigo: scanner barcode, avvisi sulle scadenze, lista della spesa. Foto AI e ricette d'ispirazione regionale italiana con l'abbonamento PRO.",
  offers: [
    { "@type": "Offer", price: "4.99", priceCurrency: "EUR", description: "Abbonamento PRO mensile, dopo 7 giorni di prova gratuita" },
    { "@type": "Offer", price: "39.99", priceCurrency: "EUR", description: "Abbonamento PRO annuale, dopo 7 giorni di prova gratuita" },
  ],
};

const DOMANDE = [
  ["Devo inserire tutto a mano?", "No. Inquadri il codice a barre e l'app cerca il prodotto. Con PRO puoi anche fotografare il prodotto o lo scontrino."],
  ["Cosa succede dopo i 7 giorni?", "La prova finisce da sola e non diventa un abbonamento: non ti chiediamo la carta per provare. Se vuoi continuare sul web scegli PRO; se no, i tuoi dati restano salvati e dal profilo puoi esportarli o eliminare l'account."],
  ["Funziona su Android e su iPhone?", "Su iPhone si scarica dall'App Store. Su Android e dal computer si apre nel browser da app.frigoradar.it e si aggiunge alla schermata Home."],
  ["Chi vede quello che ho in frigo?", "Tu e le persone con cui scegli di condividere il frigo. I dati stanno su server nell'Unione Europea e non li vendiamo a nessuno."],
];

const LETTURE = [
  ["/blog/scadenza-vs-tmc", "«Da consumarsi entro» e «preferibilmente entro» non sono la stessa cosa"],
  ["/blog/conservazione-verdure-frigo", "Come far durare di più le verdure in frigo"],
  ["/blog/ridurre-sprechi-alimentari", "Cinque modi pratici per buttare meno cibo"],
];

function Prova({ children = "Crea il mio frigo" }) {
  return (
    <div className={s.invito}>
      <a className={s.pulsante} href={REGISTRATI}>{children}</a>
      <p>7 giorni gratis, senza carta. La prova finisce da sola.</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SEO title="FrigoRadar: l'app che ti dice cosa scade prima nel frigo" description="Tieni d'occhio le scadenze del frigo: codice a barre, avvisi prima che i prodotti scadano, lista della spesa. 7 giorni di prova gratis, senza carta." path="/" jsonLd={softwareAppJsonLd} />
      <main className={s.pagina}>
        <section className={s.apertura}>
          <div className={s.testo}>
            <h1>Cosa scade prima nel tuo frigo?</h1>
            <p className={s.sommario}>FrigoRadar tiene il conto delle date al posto tuo e ti avvisa prima che il cibo finisca nella spazzatura.</p>
            <Prova />
          </div>
          <FrigoProva />
        </section>

        <section className={s.dentro}>
          <div className={s.telefoni}>
            <img src="/schermate/frigo.webp" width="600" height="1200" alt="Il frigo nell'app: mozzarella che scade oggi, latte tra quattro giorni, avviso sulle scadenze in alto" />
            <img src="/schermate/spesa.webp" width="600" height="1200" loading="lazy" alt="La lista della spesa nell'app: le mele già prese passano nel frigo con un tocco" />
          </div>
          <div>
            <h2>Nell&apos;app il frigo è il tuo</h2>
            <dl className={s.fatti}>
              <dt>Aggiungi con il codice a barre</dt>
              <dd>Inquadri la confezione, scegli la data, fatto. Frigo, freezer e dispensa restano separati.</dd>
              <dt>Un&apos;email due giorni prima</dt>
              <dd>La mattina ricevi l&apos;elenco di quello che sta per scadere. Se vuoi, la spegni con un tocco.</dd>
              <dt>Dalla spesa al frigo</dt>
              <dd>Spunti una cosa dalla lista e con un tocco va nel frigo, senza riscriverla.</dd>
              <dt>Un frigo per tutta la casa</dt>
              <dd>Lo condividi con chi vive con te e lo vedete aggiornato tutti.</dd>
            </dl>
          </div>
        </section>

        <section className={s.prezzi}>
          <h2>Quanto costa</h2>
          <table>
            <thead>
              <tr><th scope="col">Cosa fai</th><th scope="col">Prova, 7 giorni</th><th scope="col">PRO</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Codice a barre, scadenze e avvisi</th><td>Sì</td><td>Sì</td></tr>
              <tr><th scope="row">Lista della spesa e frigo condiviso</th><td>Sì</td><td>Sì</td></tr>
              <tr><th scope="row">Prodotti da una foto o dallo scontrino, con l&apos;AI</th><td>No</td><td>Sì</td></tr>
              <tr><th scope="row">Ricette con quello che hai, con l&apos;AI</th><td>No</td><td>Sì</td></tr>
              <tr className={s.totale}><th scope="row">Prezzo</th><td>0 €</td><td>4,99 € al mese o 39,99 € all&apos;anno</td></tr>
            </tbody>
          </table>
          <p>Prezzi sul web. PRO si rinnova da solo e lo disdici quando vuoi dall&apos;app. <a href="/termini">Condizioni complete</a></p>
        </section>

        <section className={s.domande}>
          <h2>Prima di provare</h2>
          {DOMANDE.map(([d, r]) => (
            <details key={d}><summary>{d}</summary><p>{r}</p></details>
          ))}
        </section>

        <section className={s.chi}>
          <div>
            <h2>Chi c&apos;è dietro</h2>
            <p>FrigoRadar lo fa Vincenzo Durante, da Noci, in Puglia. Per una domanda o un problema scrivi a <a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a>.</p>
            <p>Niente pubblicità con i tuoi dati, foto in un archivio privato, account che elimini dall&apos;app quando vuoi. <a href="/privacy">Come trattiamo i dati</a></p>
          </div>
          <div>
            <h2>Da leggere davanti al frigo</h2>
            <ul>{LETTURE.map(([href, titolo]) => <li key={href}><a href={href}>{titolo}</a></li>)}</ul>
          </div>
        </section>

        <section className={s.fine}>
          <h2>Apri il frigo e comincia da tre prodotti</h2>
          <Prova />
          <p>Hai un iPhone? <a href={APP_STORE}>Scaricala dall&apos;App Store</a></p>
        </section>
      </main>
    </>
  );
}
