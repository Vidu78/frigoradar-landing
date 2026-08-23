// pages/_app.js
import Head from "next/head";
import CookieBanner from "../components/CookieBanner";

const SEARCH_CONSOLE_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>{SEARCH_CONSOLE_TOKEN && <meta name="google-site-verification" content={SEARCH_CONSOLE_TOKEN} />}</Head>
      <Component {...pageProps} />
      <CookieBanner />
    </>
  );
}
