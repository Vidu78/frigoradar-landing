# CONFORMITA.md — landing FrigoRadar (frigoradar.it)

## 26/12/2026: nuova pagina iniziale

- Contatore proprio senza cookie, descritto in `pages/privacy.js` («Statistiche delle visite»); il frigo di prova non invia i prodotti toccati.
- Nessuna recensione, numero di utenti o risparmio dichiarato. Prezzi e prova uguali a `pages/termini.js`. Schermate vere dell'app con dati di esempio.
- Giorni del frigo di prova: stime prudenti, con l'avviso che etichetta e indicazioni del produttore vincono sempre.
- Font serviti dal sito (nessuna chiamata a Google Fonts). Titolare e contatti in fondo e nell'informativa.
- Accessibilità: un solo h1, pulsanti con `aria-pressed`, risultato annunciato (`aria-live`), focus visibile, movimento ridotto rispettato, nessuno scorrimento orizzontale a 320 px.

Data: 20/12/2026 · metodo: skill `conformita-sito`, lettura del codice della landing e dell'app (`pwa-app`), pagine e header live con `curl`, build locale aperta con Obscura.
Per l'app (`app.frigoradar.it`) vedi `pwa-app/CONFORMITA.md`.

> Non è un parere legale. Ciò che non è certo resta **DA VERIFICARE**. Nessun segnaposto sulle pagine: indirizzo fornito dal titolare il 20/12/2026.

---

## 1. Corretto (prima → dopo)

| # | Prima | Dopo | Commit |
|---|---|---|---|
| 1 | JSON-LD della home con valutazione 4.7 / 128 recensioni (non reali) | tolta | `bf1afc3` |
| 2 | Canonical, og:url, sitemap, robots su `frigoradar.app` | `frigoradar.it`; pulsante della home verso `app.frigoradar.it` | `bf1afc3` |
| 3 | og-image e favicon 404 (`public/` conteneva solo robots.txt) | `og-image.png` (512×512, icona dell'app), `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` copiati dall'app; scheda social `summary` | `bf1afc3` |
| 4 | `/come-funziona` in sitemap ma 404 | tolta dalla sitemap (il "Come funziona" è già nella home) | `bf1afc3` |
| 5 | Termini: bozza locale "PRO non ancora acquistabile" (falso); versione live con solo 4,99 €/mese, senza venditore né recesso; `legal@frigoradar.app` (dominio inesistente) | venditore (nome, codice fiscale), Free con crediti AI, prova PRO 7 giorni senza carta, 4,99 €/mese o 39,99 €/anno, rinnovo automatico, disdetta dal portale Stripe, recesso 14 giorni con rimborso proporzionale e modulo tipo, legge e foro del consumatore, `info@vincenzodurante.it` | `e0e880d` |
| 6 | Privacy senza titolare né reclamo al Garante | titolare con codice fiscale, reclamo al Garante, contatto funzionante `info@vincenzodurante.it` accanto a `privacy@frigoradar.it` | `b514128` |
| 7 | Bozza: "il telefono invia la posizione arrotondata" (falso: arrotonda il server, `api/negoziVicini.ts`) | "il telefono la invia al nostro server, che la arrotonda a circa 100 metri" | `b514128` |
| 8 | Email di promemoria citate di sfuggita | sezione dedicata: Brevo, mittente `modulo@vincenzodurante.it`, disiscrizione dal link; riepilogo settimanale del lunedì annunciato come "in arrivo" | `b514128` |
| 9 | Fornitori mancanti; "Open Food Facts: nessun dato personale" (il browser invia l'IP); foto "non conservate dai terzi" (non verificato) | aggiunti Vercel, login Google, Pollinations, Google Fonts; Open Food Facts riceve codice e IP; Gemini descritto senza promesse | `b514128` |
| 10 | Banner cookie mostrato anche senza Google Analytics configurato (in produzione l'ID GA non c'è: nessun `gtag` nel bundle live); testo "cookie analitici anonimizzati"; Accetta più evidente di Rifiuta; nessun modo di cambiare idea | banner solo se `NEXT_PUBLIC_GA_MEASUREMENT_ID` è impostato; Accetta e Rifiuta identici; testo corretto; "Preferenze cookie" nel piè di pagina (se GA attivo); sezione "Cookie e memoria del browser" in privacy | `b514128` |
| 11 | Nessun link a Privacy e Termini nelle pagine; `<html>` senza `lang` | piè di pagina con Privacy, Termini, contatto; `pages/_document.js` con `lang="it"` | `b514128` |
| 12 | "l'AI riconosce in 2 secondi", "notifica 5 giorni prima" (l'email parte 2 giorni prima, `api/cronNotifiche.ts`), "porzioni scalabili" (non trovato nell'app), "lista che si aggiorna da sola" | riformulati in modo verificabile | `1e0f9db` |

## 2. Verificato e a posto (con la prova)

- Build `npm run build` OK; `next start` locale: `/`, `/termini`, `/privacy`, `/sitemap.xml`, `/ricette`, `/blog`, `/robots.txt`, `/og-image.png`, `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png` → 200; `/come-funziona` → 404 e assente dalla sitemap (8 URL, tutti su frigoradar.it).
- Home renderizzata: `<html lang="it">`, nessun `ratingValue`, og:image e favicon presenti; testi di Termini e Privacy letti con Obscura.
- Prezzi e prova: 4,99 / 39,99 € dai testi dell'app (`src/i18n/locales/it.json`); prova 7 giorni da `trial_until` (`supabase/migrations/20260831_crediti_ai.sql`), senza Stripe; Checkout Stripe senza `automatic_tax` (nessuna imposta aggiunta al prezzo mostrato); eliminazione account = disdetta Stripe (`d52e909` su main dell'app).
- Header live: CSP, HSTS, Permissions-Policy, X-Frame-Options presenti (`next.config.js`).
- Nessun iframe, video, mappa, font remoto o widget di terzi nella landing; unica memoria del browser: `cookie_consent` (localStorage).
- Contrasti: piè di pagina `#0B3D3B` su bianco, pulsanti del banner `#0B3D3B` su bianco, segnaposto nero su `#FFE08A`: tutti ben sopra 4,5:1.
- Blog: nessun numero, statistica o testimonianza.

## 3. DA VERIFICARE prima di pubblicare (in ordine di rischio)

1. **Vendita senza P.IVA**: vendere un abbonamento ricorrente come persona fisica (attività abituale) va verificato con il **commercialista**, insieme a IVA, ricevute e dati del D.Lgs. 70/2003.
2. **Testo del recesso** (Termini, sezione "Diritto di recesso"): scritto sul Codice del Consumo (14 giorni, avvio immediato su richiesta, rimborso proporzionale, modulo tipo) → **da far verificare al commercialista** (e/o a un legale). Manca anche la raccolta della richiesta espressa di avvio immediato al checkout: oggi è solo nei Termini (vedi `pwa-app/CONFORMITA.md`, punto 3, `consent_collection`).
3. ~~Indirizzo del venditore~~: fornito il 20/12/2026 (Via Fiume 9/c, 70015 Noci BA), inserito in Termini e Privacy.
4. **Disdetta "a fine periodo"** e "nessun rimborso parziale": vero solo se il portale clienti Stripe è configurato con "annulla a fine periodo". Controllare in Stripe Dashboard → Impostazioni → Portale clienti.
5. **Basi giuridiche** dei trattamenti (account, email di promemoria, statistiche) non scritte nell'informativa: le sceglie il titolare.
6. **Piano Gemini** (gratuito o a pagamento) e paese di trattamento di foto e scontrini; su quella base completare la voce Gemini e i trasferimenti extra-UE (Google, Vercel, Brevo, Stripe, Pollinations).
7. Casella **privacy@frigoradar.it**: esistenza non verificata (per questo accanto c'è `info@vincenzodurante.it`).
8. **Login con Apple**: nel codice dell'app è stato trovato solo `provider: 'google'`; se Apple è attivo, aggiungerlo all'informativa.
9. **Riepilogo settimanale del lunedì**: annunciato come "in arrivo"; quando parte, aggiornare la privacy (e la data).
10. **Google Analytics**: oggi non configurato in produzione. Se si imposta `NEXT_PUBLIC_GA_MEASUREMENT_ID`, il banner ricompare: provarlo (blocco prima del consenso, Rifiuta, Preferenze cookie) e valutare se i cookie `_ga` già scritti vanno cancellati alla revoca.
11. **JSON-LD** home: `operatingSystem: "iOS, Android"` e `price: "0"` (c'è anche il PRO a pagamento) → confermare.
12. **Ricette di esempio** in `/ricette`: calorie per porzione senza fonte.
13. Età minima (14 anni per i servizi online, maggiore età per pagare) non indicata nei Termini.
14. Accordi art. 28 / DPA con Supabase, Vercel, Brevo, Google, Stripe; European Accessibility Act per il servizio a pagamento (esenzione microimprese da verificare).

## 4. Requisiti di legge da segnalare (da verificare con un legale)

GDPR e Codice privacy · Codice del Consumo (recesso, informazioni precontrattuali, rinnovo automatico) · D.Lgs. 70/2003 commercio elettronico · Direttiva Omnibus (D.Lgs. 26/2023, recensioni) · European Accessibility Act (D.Lgs. 82/2022) · AI Act art. 50 (contenuti generati con IA: gestito nell'app).
