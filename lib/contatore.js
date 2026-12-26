// Contatore visite del Cruscotto (lo stesso di trullapp.it, pugliamovea.it e ordimio.it):
// nessun cookie, nessun dato dell'account. Spento in sviluppo, sulle anteprime, per chi chiede
// di non essere tracciato e per i browser automatici.
import Router from "next/router";

const CRUSCOTTO = "https://cruscotto-fawn.vercel.app/api/v";
const spento = () => location.hostname.replace(/^www\./, "") !== "frigoradar.it" || navigator.doNotTrack === "1" || navigator.webdriver;

export function manda(dati) {
  if (spento()) return;
  try {
    navigator.sendBeacon(CRUSCOTTO, JSON.stringify({ p: location.pathname, ...dati }));
  } catch { /* contatore facoltativo */ }
}

export function avviaContatore() {
  const inizio = Date.now();
  let uscito = false;
  const vista = () => manda({ t: "vista", r: document.referrer });
  const esci = () => { if (!uscito) { uscito = true; manda({ t: "uscita", s: (Date.now() - inizio) / 1000 }); } };
  const nascosta = () => { if (document.visibilityState === "hidden") esci(); };
  const tocco = (e) => {
    const href = e.target.closest?.("a")?.getAttribute("href") ?? "";
    if (href.includes("app.frigoradar.it")) manda({ t: "clic", d: href.includes("registrati") ? "crea-frigo" : "accedi" });
    else if (href.includes("apps.apple.com")) manda({ t: "clic", d: "app-store" });
  };
  vista();
  Router.events.on("routeChangeComplete", vista);
  document.addEventListener("visibilitychange", nascosta);
  addEventListener("pagehide", esci);
  document.addEventListener("click", tocco);
  return () => {
    Router.events.off("routeChangeComplete", vista);
    document.removeEventListener("visibilitychange", nascosta);
    removeEventListener("pagehide", esci);
    document.removeEventListener("click", tocco);
  };
}
