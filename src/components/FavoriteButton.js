"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "pokedex-favorites";

export default function FavoriteButton({ pokemonId }) {
  const [favorite, setFavorite] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setFavorite(saved.includes(pokemonId));
    } catch {
      setFavorite(false);
    }
    setReady(true);
  }, [pokemonId]);

  function toggleFavorite() {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      saved = [];
    }

    const updated = saved.includes(pokemonId)
      ? saved.filter((id) => id !== pokemonId)
      : [...saved, pokemonId];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setFavorite(updated.includes(pokemonId));
  }

  return (
    <button
      className={`favorite-button ${favorite ? "favorite-active" : ""}`}
      onClick={toggleFavorite}
      disabled={!ready}
    >
      {favorite ? "★ Dans mes favoris" : "☆ Ajouter aux favoris"}
    </button>
  );
}
