import { useCallback, useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon.interface";
import { PokemonService } from "../services/pokemon.service";


export const useGameManager = () => {
    const [pokemon, setPokemon] = useState<Pokemon | null>(null); 
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing");



    const handlePokemonGuess = useCallback((userInput: string) => {
        if (!pokemon) return;

        const isCorrect = PokemonService.comparePokemonNames(pokemon.name, userInput);
        if (isCorrect) {
            setGameState("won");
        } else {
            setGameState("lost");
        }
    }, [pokemon]);

    
    const fetchRandomPokemon = useCallback(async () => {
        setLoading(true);
        setError(null);
        setGameState("playing");
        try {
            const randomPokemon = await PokemonService.getRandomPokemon();
            // console.log("Fetched Pokémon:", randomPokemon.name); // Log the fetched Pokémon data
            setPokemon(randomPokemon);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // La carga inicial activa isLoading y limpia error antes de esperar la respuesta.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchRandomPokemon();
    }, [fetchRandomPokemon]);

    return { pokemon, loading, error, fetchRandomPokemon, handlePokemonGuess, gameState, };

}