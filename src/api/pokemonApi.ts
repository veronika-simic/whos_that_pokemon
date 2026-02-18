import axios from "axios";

export const fetchPokemons = async () => {
  const offset = Math.floor(Math.random() * 120);
  const response = await axios.get(
    `https://pokeapi.co/api/v2/pokemon?limit=4&offset=${offset}`,
  );
  return response.data.results;
};
