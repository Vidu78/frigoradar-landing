// components/CookieBanner.js
import { useEffect, useState } from "react";
import Analytics from "./Analytics";

// Senza ID di Google Analytics il sito non usa cookie non tecnici: niente banner.
const GA_ATTIVO = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

const bottone = { padding: "8px 16px", background: "#fff", color: "#0B3D3B", border: "1px solid #fff", borderRadius: 8, fontWeight: 700, cursor: "pointer" };

export default function CookieBanner() {
  const [consent, setConsent] = useState(undefined);

  useEffect(() => {
    setConsent(localStorage.getItem("cookie_consent"));
  }, []);

  if (!GA_ATTIVO) return null;

  function accept() { localStorage.setItem("cookie_consent", "accepted"); setConsent("accepted"); }
  function reject() { localStorage.setItem("cookie_consent", "rejected"); setConsent("rejected"); }

  return (
    <>
      {consent === "accepted" && <Analytics />}
      {consent === null && (
        <div role="dialog" aria-label="Scelta sui cookie" style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0B3D3B", color: "#fff", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, zIndex: 999 }}>
          <span style={{ fontSize: 14 }}>
            Con il tuo consenso usiamo Google Analytics per le statistiche delle visite. Se rifiuti non carichiamo nessuno strumento di statistica. Dettagli nella{" "}
            <a href="/privacy" style={{ color: "#fff" }}>Privacy Policy</a>.
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={reject} style={bottone}>Rifiuta</button>
            <button onClick={accept} style={bottone}>Accetta</button>
          </div>
        </div>
      )}
    </>
  );
}
