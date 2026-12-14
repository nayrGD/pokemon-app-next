import Link from "next/link";
import { getPokemonArtwork } from "@/lib/pokeapi";

export default function PokemonCard({ pokemon }) {
  const image = getPokemonArtwork(pokemon);
  const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  return (
    <Link href={`/pokemon/${pokemon.id}`} className="pokemon-card">
      <div className="card-number">N° {String(pokemon.id).padStart(3, "0")}</div>
      <div className="pokemon-art">
        {image ? <img src={image} alt={name} loading="lazy" /> : <span>?</span>}
      </div>
      <h2>{name}</h2>
      <div className="type-list">
        {pokemon.types.map(({ type }) => (
          <span className={`type type-${type.name}`} key={type.name}>
            {type.name}
          </span>
        ))}
      </div>
      <span className="card-arrow">Voir la fiche ↗</span>
    </Link>
  );
}
