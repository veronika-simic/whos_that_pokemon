import axios from "axios";

export const fetchPokemon = async () => {
  const randomId = Math.floor(Math.random() * 120);
  const response = await axios.get(
    `https://pokeapi.co/api/v2/pokemon/${randomId}`,
  );
  return response.data;
};
