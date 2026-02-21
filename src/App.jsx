import "./App.css";
import { useEffect, useState, useRef } from "react";
import { fetchPokemon } from "./api/pokemonApi";
import { getRandomRecord } from "./utils/getRandomRecord";

function App() {
  const pokemonCache = useRef([]);
  const [currentPokemons, setCurrentPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  const pickRandomPokemons = () => {
    setCurrentPokemons(getRandomRecord(pokemonCache.current));
  };

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const response = await fetchPokemon();
        pokemonCache.current = response;
        pickRandomPokemons();
        setLoading(false);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(true);
      }
    };

    loadPokemons();
  }, []);

  const handleCorrectAnswer = () => {
    pickRandomPokemons();
  };

  return (
    <main>
      {currentPokemons.map((pokemon) => (
        <p key={pokemon.name}>{pokemon.name}</p>
      ))}
      <button onClick={handleCorrectAnswer}>Correct!</button>
    </main>
  );
}

export default App;
