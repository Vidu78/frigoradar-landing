// Il frigo da toccare in apertura: si sceglie cosa è aperto, i cartellini si mettono in fila per scadenza.
// Le durate sono le stesse dell'app (pwa-app/src/utils/conservazione.ts, "apertoGiorni" per categoria).
import { useEffect, useMemo, useRef, useState } from "react";
import { manda } from "../lib/contatore";
import s from "./Landing.module.css";

const CIBI = [
  ["Latte", 4], ["Insalata", 3], ["Mozzarella", 4], ["Pesce fresco", 1], ["Prosciutto cotto", 3],
  ["Sugo", 4], ["Succo", 3], ["Torta", 7],
];

function quando(giorni, oggi) {
  const d = new Date(oggi);
  d.setDate(d.getDate() + giorni);
  return { numero: d.getDate(), nome: giorni === 1 ? "domani" : d.toLocaleDateString("it-IT", { weekday: "long" }) };
}

export default function FrigoProva() {
  const [scelti, setScelti] = useState(["Latte", "Insalata"]);
  // La data si calcola solo nel browser: la pagina è statica e il giorno della pubblicazione non conta.
  const [oggi, setOggi] = useState(null);
  const contato = useRef(false);
  useEffect(() => setOggi(Date.now()), []);

  const fila = useMemo(() => CIBI.filter(([n]) => scelti.includes(n)).sort((a, b) => a[1] - b[1]), [scelti]);
  const tocca = (nome) => {
    setScelti((v) => (v.includes(nome) ? v.filter((x) => x !== nome) : [...v, nome]));
    if (!contato.current) { contato.current = true; manda({ t: "clic", d: "prova-frigo" }); }
  };
  const primo = fila[0];

  return (
    <div className={s.prova}>
      <fieldset className={s.scelta}>
        <legend>Cosa hai di aperto in frigo? Tocca</legend>
        {CIBI.map(([nome]) => (
          <button key={nome} type="button" aria-pressed={scelti.includes(nome)} onClick={() => tocca(nome)}>{nome}</button>
        ))}
      </fieldset>

      <p className={s.verdetto} aria-live="polite">
        {!oggi ? "\u00a0" : primo ? <>Comincia da: <strong>{primo[0].toLowerCase()}</strong>, entro {quando(primo[1], oggi).nome}.</> : "Il ripiano è vuoto: tocca un prodotto."}
      </p>

      <ul className={s.ripiano}>
        {fila.map(([nome, giorni]) => {
          const q = oggi ? quando(giorni, oggi) : null;
          return (
            <li key={nome} className={giorni <= 1 ? s.subito : giorni <= 3 ? s.presto : s.calma}>
              <span className={s.numero}>{q ? q.numero : "\u00a0"}</span>
              <span className={s.entro}>{q ? `Entro ${q.nome}` : "\u00a0"}</span>
              <span className={s.cibo}>{nome}</span>
            </li>
          );
        })}
      </ul>
      <p className={s.nota}>Stime prudenti per prodotti aperti oggi. La data e le indicazioni sull&apos;etichetta vincono sempre.</p>
    </div>
  );
}
