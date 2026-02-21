import type { Pokemon } from "../types/pokemon";

export function getRandomRecord(pokemons: Pokemon[], count = 4) {
  return [...pokemons].sort(() => Math.random() - 0.5).slice(0, count);
}
