// pages/_app.js
import Head from "next/head";
import CookieBanner from "../components/CookieBanner";

const SEARCH_CONSOLE_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";
const GA_ATTIVO = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

// Cancella la scelta salvata e ricarica: il banner ricompare e si puo' cambiare idea.
function preferenzeCookie() {
  localStorage.removeItem("cookie_consent");
  window.location.reload();
}

const link = { color: "#0B3D3B" };

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>{SEARCH_CONSOLE_TOKEN && <meta name="google-site-verification" content={SEARCH_CONSOLE_TOKEN} />}</Head>
      <Component {...pageProps} />
      <footer style={{ maxWidth: 780, margin: "0 auto", padding: "24px 24px 96px", fontFamily: "system-ui", fontSize: 14, borderTop: "1px solid #eee", display: "flex", gap: 16, flexWrap: "wrap" }}>
        <a href="/privacy" style={link}>Privacy</a>
        <a href="/termini" style={link}>Termini di servizio</a>
        {GA_ATTIVO && <button onClick={preferenzeCookie} style={{ ...link, background: "none", border: "none", padding: 0, font: "inherit", textDecoration: "underline", cursor: "pointer" }}>Preferenze cookie</button>}
        <a href="mailto:info@vincenzodurante.it" style={link}>info@vincenzodurante.it</a>
      </footer>
      <CookieBanner />
    </>
  );
}
