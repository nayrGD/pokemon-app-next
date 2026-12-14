"use client";

import { useEffect, useMemo, useState } from "react";
import PokemonCard from "@/components/PokemonCard";

export default function PokemonExplorer() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPokemon() {
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
        if (!response.ok) throw new Error("Impossible de récupérer la liste des Pokémon.");

        const data = await response.json();
        const details = await Promise.all(
          data.results.map(async (item) => {
            const result = await fetch(item.url);
            if (!result.ok) throw new Error("Une fiche Pokémon n'a pas pu être chargée.");
            return result.json();
          })
        );

        if (active) setPokemon(details);
      } catch (err) {
        if (active) setError(err.message || "Une erreur est survenue.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPokemon();
    return () => { active = false; };
  }, []);

  const filteredPokemon = useMemo(() => {
    const query = search.trim().toLowerCase().replace(/^#/, "");
    if (!query) return pokemon;

    return pokemon.filter((item) =>
      item.name.toLowerCase().includes(query) ||
      String(item.id).includes(query)
    );
  }, [pokemon, search]);

  return (
    <main className="home-page">
      <header className="topbar">
        <a href="/" className="brand">
          <span className="brand-symbol">◉</span>
          <span>POKÉDEX</span>
        </a>
        <span className="topbar-caption">DATABASE · KANTO & AU-DELÀ</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> BASE DE DONNÉES POKÉMON</p>
          <h1>À la rencontre<br />des <span>Pokémon.</span></h1>
          <p className="hero-description">
            Explore les 100 premiers Pokémon. Découvre leurs types,
            leurs caractéristiques et leurs capacités.
          </p>
          <a href="#pokedex" className="hero-button">Découvrir le Pokédex <span>↓</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-circle circle-back" />
          <div className="hero-circle circle-front" />
          <div className="pokeball">
            <div className="pokeball-line" />
            <div className="pokeball-center"><span /></div>
          </div>
          <span className="hero-star star-a">✦</span>
          <span className="hero-star star-b">✧</span>
          <span className="hero-index">001 — 100</span>
        </div>
      </section>

      <section id="pokedex" className="catalogue">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LE CATALOGUE</p>
            <h2>Les Pokémon <span>.</span></h2>
          </div>
          <p className="count-label">
            {loading ? "Chargement..." : `${filteredPokemon.length} / ${pokemon.length} Pokémon`}
          </p>
        </div>

        <label className="search-bar">
          <span className="search-icon">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher par nom ou numéro (ex. Pikachu, 25)..."
            aria-label="Rechercher un Pokémon par nom ou numéro"
          />
          {search && (
            <button type="button" onClick={() => setSearch("")} aria-label="Effacer la recherche">
              ×
            </button>
          )}
        </label>

        {error && <div className="error-box">{error} Vérifie ta connexion puis actualise la page.</div>}

        {loading ? (
          <div className="loading">
            <div className="loading-ball"><span /></div>
            <p>Récupération des 100 premiers Pokémon...</p>
          </div>
        ) : filteredPokemon.length ? (
          <div className="pokemon-grid">
            {filteredPokemon.map((item) => (
              <PokemonCard key={item.id} pokemon={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div>?</div>
            <h3>Aucun Pokémon trouvé</h3>
            <p>Essaie un autre nom ou un autre numéro.</p>
            <button onClick={() => setSearch("")}>Effacer la recherche</button>
          </div>
        )}
      </section>

      <footer className="footer">
        <a href="/" className="brand"><span className="brand-symbol">◉</span> POKÉDEX</a>
        <span>Données fournies par <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokeAPI</a></span>
        <span>Créé pour les dresseurs Pokémon.</span>
      </footer>
    </main>
  );
}
