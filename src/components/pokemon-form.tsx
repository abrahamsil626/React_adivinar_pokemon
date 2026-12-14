interface Props {
  handleGuess: (userInput: string) => void;
  gameState: "playing" | "won" | "lost";
}


import { useState } from "react"

const PokemonForm = ({ handleGuess, gameState }: Props) => {
    
  const [inputValue, setInputValue] = useState("")

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleGuess(inputValue)
    setInputValue("")
  }
 
  return (
      <form className="input-group my-4" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="¿Quién es ese Pokémon?"
          aria-label="¿Quién es ese Pokémon?"
          autoFocus
          value={inputValue}
          onChange={handleInputChange}
          disabled={gameState !== "playing"}
        />
        <button
          className="btn-outline theme-secondary input-group-btn"
          type="submit"
          disabled={inputValue.trim() === '' || gameState !== "playing"}
        >
          Jugar
        </button>
      </form>

    )
  }
  
  export default PokemonForm