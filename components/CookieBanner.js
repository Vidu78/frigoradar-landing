// components/CookieBanner.js
import { useEffect, useState } from "react";
import Analytics from "./Analytics";

export default function CookieBanner() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("cookie_consent") : null;
    if (stored) setConsent(stored);
  }, []);

  function accept() { localStorage.setItem("cookie_consent", "accepted"); setConsent("accepted"); }
  function reject() { localStorage.setItem("cookie_consent", "rejected"); setConsent("rejected"); }

  return (
    <>
      {consent === "accepted" && <Analytics />}
      {consent === null && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0B3D3B", color: "#fff", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, zIndex: 999 }}>
          <span style={{ fontSize: 14 }}>
            Usiamo cookie analitici anonimizzati per migliorare il sito. Vedi la nostra{" "}
            <a href="/privacy" style={{ color: "#2ECC71" }}>Privacy Policy</a>.
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={reject} style={{ padding: "8px 16px", background: "transparent", color: "#fff", border: "1px solid #fff", borderRadius: 8 }}>Rifiuta</button>
            <button onClick={accept} style={{ padding: "8px 16px", background: "#2ECC71", color: "#0B3D3B", border: "none", borderRadius: 8, fontWeight: 700 }}>Accetta</button>
          </div>
        </div>
      )}
    </>
  );
}
