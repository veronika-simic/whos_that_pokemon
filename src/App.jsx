import { useEffect, useState } from "react";
import { fetchPokemon } from "./api/pokemonApi";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [randomNumber, setRandomNumber] = useState(() =>
    Math.floor(Math.random() * 4),
  );

  useEffect(() => {
    const loadPokemons = async () => {
      const results = await Promise.all(
        Array.from({ length: 4 }, () => fetchPokemon()),
      );
      setPokemons(results);
    };

    loadPokemons();
  }, []);

  return (
    <main>
      <img src={pokemons[randomNumber].sprites.front_default} alt="" />
      <div className="button-container"></div>
    </main>
  );
}

export default App;
