import { useEffect, useState } from "react";
import { fetchPokemons } from "./api/pokemonApi";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const loadPokemons = async () => {
      const data = await fetchPokemons();
      setPokemons(data);
    };
    loadPokemons();
  }, []);

  return (
    <main>
      {pokemons.map((pokemon) => (
        <button>{pokemon.name}</button>
      ))}
    </main>
  );
}

export default App;
