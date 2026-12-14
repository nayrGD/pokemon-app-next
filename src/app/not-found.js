import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Pokémon introuvable</h1>
      <p>Cette fiche ne semble pas exister dans notre Pokédex.</p>
      <Link href="/">← Retour au Pokédex</Link>
    </main>
  );
}
