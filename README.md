# ¿Quién es ese Pokémon?

Juego web en React donde tienes que adivinar el nombre del Pokémon que aparece en pantalla. La aplicación obtiene un Pokémon aleatorio de la [PokéAPI](https://pokeapi.co/) y muestra su ilustración en forma de silueta hasta que termina la ronda.

> **Prueba el proyecto en vivo:** [reactadivinarpokemon.netlify.app](https://reactadivinarpokemon.netlify.app/)

## Cómo se hizo

1. **Datos del juego.** La [PokéAPI](https://pokeapi.co/) proporciona el Pokémon y su ilustración oficial. Cada ronda elige un ID aleatorio entre 1 y 150.
2. **Lógica.** El hook [`useGameManager`](src/hooks/use-game-manager.ts) gestiona la carga, la respuesta y los estados de la partida; [`PokemonService`](src/services/pokemon.service.ts) consulta la API y compara los nombres.
3. **Interfaz.** La pantalla se divide en componentes para mostrar el Pokémon, recibir la respuesta y presentar el resultado.

> El juego consulta la PokéAPI directamente desde el navegador; necesita conexión a internet y no requiere backend propio.

## Funcionalidad

- Muestra la ilustración de un Pokémon aleatorio como silueta.
- Permite intentar adivinar su nombre.
- Indica si la respuesta es correcta y revela el Pokémon al terminar la ronda.
- Celebra los aciertos con confeti y permite iniciar otra ronda.
- Muestra un indicador mientras carga los datos y un mensaje si ocurre un error.

## Stack

React 19 · TypeScript · Vite · Bootstrap · PokéAPI

## Empezar

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir el juego.

| Script | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Comprueba los tipos de TypeScript y genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build para revisarlo. |
| `npm run lint` | Ejecuta ESLint. |

## Estructura

```
src/
  components/   Pantalla del Pokémon, formulario, resultado e indicador de carga
  hooks/        useGameManager: estado y flujo de la partida
  services/     Consulta de PokéAPI y comparación de nombres
  types/        Tipo de los datos de Pokémon
  App.tsx       Composición de la pantalla principal
  index.css     Estilos globales
public/         Iconos y favicon
```
