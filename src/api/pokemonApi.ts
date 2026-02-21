import axios from "axios";

export const fetchPokemon = async () => {
  const response = await axios.get(
    `https://pokeapi.co/api/v2/pokemon?limit=1350&offset=0`,
  );
  return response.data.results;
};
