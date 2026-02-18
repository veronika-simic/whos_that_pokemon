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
        <p>{pokemon.name}</p>
      ))}
    </main>
  );
}

export default App;
