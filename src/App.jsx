import { useEffect, useState } from "react";
import { fetchPokemon } from "./api/pokemonApi";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    const loadPokemon = async () => {
      const data = await fetchPokemon();

      setPokemon(data);
    };
    loadPokemon();
  }, []);

  console.log(pokemon);
  return (
    <main>
      <div className="button-container">
        <img src={pokemon.sprites.front_default} alt="" />
        <p>{pokemon.sprites.front_default}</p>
        <p>{pokemon.name}</p>
      </div>
    </main>
  );
}

export default App;
