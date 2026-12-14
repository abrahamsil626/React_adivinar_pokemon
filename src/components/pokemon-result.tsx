interface Props {
  fetchRandomPokemon: () => void;
  gameState: "playing" | "won" | "lost";
}

const PokemonResult = ({ fetchRandomPokemon, gameState }: Props) => {

  if (gameState === "playing") {
    return null;
  }

    return (
      <div
        className={`alert ${
          gameState === "won" ? "alert-success" : "alert-danger"
        }`}
      >
        <div className="w-100 text-center">
          {gameState === "won" ? (
            <p className="mb-0">Correcto!</p>
          ) : (
            <p className="mb-0">Nope!, es incorrecto.</p>
          )}
          <button 
          onClick={fetchRandomPokemon}
          className="btn btn-primary mt-3">Volver a intentarlo</button>
        </div>
      </div>
    )
  }
  
  export default PokemonResult