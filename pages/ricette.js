// pages/ricette.js
import SEO from "../components/SEO";

const recipes = [
  { name: "Zucchine ripiene al forno", region: "Liguria", servings: 2, calories: 210,
    ingredients: ["4 zucchine", "50g pangrattato", "40g parmigiano", "1 uovo"],
    description: "Zucchine liguri ripiene al forno, pronte in 30 minuti con ingredienti semplici." },
  { name: "Cacio e pepe", region: "Lazio", servings: 2, calories: 480,
    ingredients: ["200g spaghetti", "100g pecorino romano", "pepe nero"],
    description: "Il classico romano con soli 3 ingredienti, perfetto quando il frigo è quasi vuoto." },
];

export default function Ricette() {
  const jsonLd = recipes.map((r) => ({
    "@context": "https://schema.org", "@type": "Recipe", name: r.name, recipeCuisine: "Italiana",
    recipeYield: `${r.servings} porzioni`, recipeIngredient: r.ingredients,
    nutrition: { "@type": "NutritionInformation", calories: `${r.calories} kcal per porzione` },
    description: r.description,
  }));
  return (
    <>
      <SEO title="Ricette italiane con quello che hai in frigo — FrigoRadar" description="Ricette regionali italiane con scaling automatico delle porzioni, pensate per usare gli ingredienti che hai già in casa prima che scadano." path="/ricette" jsonLd={jsonLd} />
      <main style={{ maxWidth: 780, margin: "0 auto", padding: "48px 24px", fontFamily: "system-ui" }}>
        <h1>Ricette con quello che hai in frigo</h1>
        <p>Suggerimenti regionali italiani, scalabili automaticamente per porzioni nell'app FrigoRadar.</p>
        {recipes.map((r) => (
          <article key={r.name} style={{ marginTop: 32, borderTop: "1px solid #eee", paddingTop: 24 }}>
            <h2>{r.name} ({r.region})</h2>
            <p>{r.description}</p>
            <p><strong>{r.servings} porzioni</strong> · {r.calories} kcal/porzione</p>
            <ul>{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>
        ))}
      </main>
    </>
  );
}
