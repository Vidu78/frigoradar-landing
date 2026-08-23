// pages/blog/scadenza-vs-tmc.js
import BlogLayout from "../../components/BlogLayout";

export default function Post() {
  return (
    <BlogLayout title="Data di scadenza e TMC: qual è la differenza reale?" description="Non tutte le etichette significano la stessa cosa: ecco come leggerle senza sprecare cibo per errore." path="/blog/scadenza-vs-tmc" publishDate="2026-08-03">
      <p>Sulle confezioni italiane si trovano due diciture spesso confuse: "da consumarsi entro" e "da consumarsi preferibilmente entro" (TMC). La differenza cambia il livello di rischio reale.</p>
      <h2>Da consumarsi entro (scadenza vera)</h2>
      <p>Per alimenti deperibili come latticini, carne e pesce. Superata questa data, il prodotto non va più consumato per motivi di sicurezza.</p>
      <h2>Da consumarsi preferibilmente entro (TMC)</h2>
      <p>Per prodotti a lunga conservazione come pasta o conserve. Indica quando perde le caratteristiche ottimali, non quando diventa pericoloso.</p>
      <h2>Perché questa distinzione riduce gli sprechi</h2>
      <p>Trattare un TMC come scadenza vera porta a buttare cibo perfettamente sicuro. Conoscere la differenza riduce gli sprechi senza correre rischi.</p>
    </BlogLayout>
  );
}
