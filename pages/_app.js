// pages/_app.js
import { useEffect } from "react";
import Head from "next/head";
import CookieBanner from "../components/CookieBanner";
import { avviaContatore } from "../lib/contatore";
import "../styles/globali.css";

const SEARCH_CONSOLE_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";
const GA_ATTIVO = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

// Cancella la scelta salvata e ricarica: il banner ricompare e si puo' cambiare idea.
function preferenzeCookie() {
  localStorage.removeItem("cookie_consent");
  window.location.reload();
}

export default function App({ Component, pageProps }) {
  useEffect(() => avviaContatore(), []);
  return (
    <>
      <Head>{SEARCH_CONSOLE_TOKEN && <meta name="google-site-verification" content={SEARCH_CONSOLE_TOKEN} />}</Head>
      <header className="testata">
        <div>
          <a className="marchio" href="/"><img src="/favicon.svg" alt="" width="34" height="34" />FrigoRadar</a>
          <a href="https://app.frigoradar.it/auth">Accedi</a>
        </div>
      </header>
      <Component {...pageProps} />
      <footer className="piede">
        <div>
          <a href="/blog">Consigli</a>
          <a href="/privacy">Privacy</a>
          <a href="/termini">Termini di servizio</a>
          {GA_ATTIVO && <button onClick={preferenzeCookie}>Preferenze cookie</button>}
          <a href="mailto:info@vincenzodurante.it">info@vincenzodurante.it</a>
        </div>
      </footer>
      <CookieBanner />
    </>
  );
}
