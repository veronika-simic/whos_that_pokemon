import "./App.css";
import { useEffect, useState, useRef } from "react";
import { fetchPokemon, fetchPokemonByUrl } from "./api/pokemonApi";
import { getRandomRecord } from "./utils/getRandomRecord";

function App() {
  const pokemonCache = useRef([]);
  const [round, setRound] = useState({ options: [], correct: null });
  const [loading, setLoading] = useState(true);

  const loadRound = async (cache) => {
    const randomFour = getRandomRecord(cache);
    const randomOne = randomFour[Math.floor(Math.random() * randomFour.length)];
    const fullDetails = await fetchPokemonByUrl(randomOne.url);

    setRound({ options: randomFour, correct: fullDetails });
  };

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        const response = await fetchPokemon();
        pokemonCache.current = response;
        await loadRound(response);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadPokemons();
  }, []);

  const handleAnswer = (pokemonName) => {
    if (pokemonName === round.correct.name) {
      loadRound(pokemonCache.current);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <main>
      {round.correct && (
        <div className="pokemon">
          <img
            src={round.correct.sprites.front_default}
            alt="Who's that pokémon?"
          />
        </div>
      )}
      <div className="btn-container">
        {round.options.map((pokemon) => (
          <button key={pokemon.name} onClick={() => handleAnswer(pokemon.name)}>
            {pokemon.name}
          </button>
        ))}
      </div>
    </main>
  );
}

export default App;
