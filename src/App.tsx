import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import PokemonDisplay from "./components/pokemon-display"
import PokemonForm from "./components/pokemon-form"
import PokemonResult from "./components/pokemon-result"
import { useGameManager } from "./hooks/use-game-manager";

const App = () => {

  const { pokemon, loading, error, fetchRandomPokemon, handlePokemonGuess, gameState } = useGameManager();
  
  const { width, height } = useWindowSize();

  if (error) {
    return (
      <div className="container mx-auto my-5">
        <div className="row">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="text-center">
              <h2>Error: {error}</h2>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto my-5">
      {gameState === "won" && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={300}
          recycle={false}
        />
      )}
      <div className="row">
        <div className="col-12 col-md-8 col-lg-6">
          <PokemonDisplay pokemon={pokemon} loading={loading} gameState={gameState} />
          <PokemonForm handleGuess={handlePokemonGuess} gameState={gameState} />
          <PokemonResult fetchRandomPokemon={fetchRandomPokemon} gameState={gameState} />

        </div>
      </div>
    </div>
  )
}

export default App