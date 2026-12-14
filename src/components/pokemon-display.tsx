import type { Pokemon } from "../types/pokemon.interface";
import Spinner from "./spinner";

interface Props {
  pokemon: Pokemon | null;
  loading: boolean;
  gameState: "playing" | "won" | "lost";
}

const PokemonDisplay = ({ pokemon, loading, gameState }: Props) => {

  const showAnswer = gameState === "won" || gameState === "lost";
  const name = pokemon?.name;
  const image = pokemon?.image;

  
  return (
    <div className="card">
      <div className="card-header">
        <h1 className="text-center">
          {showAnswer ? name?.toUpperCase() : "¿Quién es ese Pokemón?"}
        </h1>
      </div>
      <div className="card-body">
        {
          loading ? (
            <Spinner />
          ) : (
            <div className="text-center">
              {image && (
                <img src={image}
                  alt=""
                  className="img-fluid mx-auto d-block"
                  style={{
                    maxHeight: '300px',
                    filter: showAnswer ? 'none' : 'brightness(0)',
                    transition: "filter 0.3s ease-in-out",
                  }}
                />
              )}
            </div>
          )
        }
      </div>
    </div>
  )
}

export default PokemonDisplay