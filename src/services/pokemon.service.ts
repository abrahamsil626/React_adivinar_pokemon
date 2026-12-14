import type { Pokemon } from "../types/pokemon.interface";

const POKEMON_API_URL = 'https://pokeapi.co/api/v2/pokemon';
const MAX_POKEMON_COUNT = 150; // Maximum Pokémon ID available in the API

const getRandomPokemon = async (): Promise<Pokemon> => {
  const randomId = Math.floor(Math.random() * MAX_POKEMON_COUNT) + 1;
  const response = await fetch(`${POKEMON_API_URL}/${randomId}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon data: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
  };
}

const NormalizePokemonName = (name: string): string => {
  return name
  .toLowerCase()
  .trim()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]/g, "-");
};

const comparePokemonNames = (pokemonName: string, userNameInput: string): boolean => {
  const normalized1 = NormalizePokemonName(pokemonName);
  const normalized2 = NormalizePokemonName(userNameInput);
  return normalized1 === normalized2;
}


export const PokemonService = {
  getRandomPokemon,
  NormalizePokemonName,
  comparePokemonNames
};
  