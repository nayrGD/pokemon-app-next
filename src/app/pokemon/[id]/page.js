import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "@/components/FavoriteButton";
import { getPokemon, getPokemonSpecies, getPokemonArtwork } from "@/lib/pokeapi";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const pokemon = await getPokemon(id).catch(() => null);
  if (!pokemon) return { title: "Pokémon introuvable | Pokédex" };

  const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  return { title: `${name} | Pokédex` };
}

export default async function PokemonDetailPage({ params }) {
  const { id } = await params;
  const pokemon = await getPokemon(id).catch(() => null);
  if (!pokemon) notFound();

  const species = await getPokemonSpecies(id).catch(() => null);
  const entry = species?.flavor_text_entries?.find(
    (item) => item.language?.name === "fr"
  ) || species?.flavor_text_entries?.find(
    (item) => item.language?.name === "en"
  );

  const description = entry?.flavor_text
    ?.replace(/[\f\n\r]/g, " ")
    .replace(/\s+/g, " ") || "Aucune description disponible.";
  const image = getPokemonArtwork(pokemon);
  const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  return (
    <main className="detail-page">
      <header className="topbar detail-topbar">
        <Link href="/" className="brand"><span className="brand-symbol">◉</span> POKÉDEX</Link>
        <Link href="/" className="back-link">← Retour au catalogue</Link>
      </header>

      <section className="detail-container">
        <div className="detail-heading">
          <div>
            <p className="eyebrow">FICHE POKÉMON</p>
            <h1>{name}</h1>
            <p className="detail-number">N° {String(pokemon.id).padStart(3, "0")}</p>
          </div>
          <FavoriteButton pokemonId={pokemon.id} />
        </div>

        <div className="detail-layout">
          <div className="detail-image-panel">
            <div className="detail-image-orbit" />
            {image ? <img src={image} alt={name} /> : <span>?</span>}
          </div>

          <div className="detail-content">
            <h2>À propos</h2>
            <div className="type-list detail-types">
              {pokemon.types.map(({ type }) => (
                <span className={`type type-${type.name}`} key={type.name}>{type.name}</span>
              ))}
            </div>
            <p className="description">{description}</p>

            <div className="measurements">
              <div><span>Taille</span><strong>{(pokemon.height / 10).toFixed(1)} m</strong></div>
              <div><span>Poids</span><strong>{(pokemon.weight / 10).toFixed(1)} kg</strong></div>
              <div><span>Expérience de base</span><strong>{pokemon.base_experience ?? "—"}</strong></div>
            </div>

            <h2 className="subheading">Statistiques</h2>
            <div className="stats-list">
              {pokemon.stats.map(({ base_stat, stat }) => (
                <div className="stat-row" key={stat.name}>
                  <span>{stat.name.replace("-", " ")}</span>
                  <strong>{base_stat}</strong>
                  <div className="stat-track">
                    <span style={{ width: `${Math.min(base_stat / 255 * 100, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <h2 className="subheading">Capacités</h2>
            <div className="abilities">
              {pokemon.abilities.map(({ ability }) => (
                <span key={ability.name}>{ability.name.replace("-", " ")}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
