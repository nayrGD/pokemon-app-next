const API = "https://pokeapi.co/api/v2";

export async function getPokemon(id) {
  const response = await fetch(`${API}/pokemon/${id}`, {
    next: { revalidate: 3600 }
  });
  if (!response.ok) throw new Error("Pokémon introuvable");
  return response.json();
}

export async function getPokemonSpecies(id) {
  const response = await fetch(`${API}/pokemon-species/${id}`, {
    next: { revalidate: 86400 }
  });
  if (!response.ok) throw new Error("Description introuvable");
  return response.json();
}

export function getPokemonArtwork(pokemon) {
  return (
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.other?.home?.front_default ||
    pokemon.sprites?.front_default ||
    null
  );
}

export function getTypeColor(type) {
  const colors = {
    normal: "#a8a77a", fire: "#ee8130", water: "#6390f0",
    electric: "#f7d02c", grass: "#7ac74c", ice: "#96d9d6",
    fighting: "#c22e28", poison: "#a33ea1", ground: "#e2bf65",
    flying: "#a98ff3", psychic: "#f95587", bug: "#a6b91a",
    rock: "#b6a136", ghost: "#735797", dragon: "#6f35fc",
    dark: "#705746", steel: "#b7b7ce", fairy: "#d685ad"
  };
  return colors[type] || "#777";
}
