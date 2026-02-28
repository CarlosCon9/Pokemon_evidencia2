switch (
  prompt(
    "Ingrese una opción: a). Obtener detalles de un pokemon por nombre \n b). Obtener habilidades de un pokemon especifico por nombre \n c). Obtener información sobre un tipo específico de Pokémon \n d). Obtener una lista de los primeros 50 Pokémon",
  )
) {
  case "a":
    // a. Obtener detalles de un pokemon por nombre

    async function namePokemon() {
      try {
        const pokeName = prompt("Ingrese nombre del Pókemon").toLowerCase();
        console.log(pokeName);
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${pokeName}`,
        );

        if (!res.ok) {
          throw new Error("Pókemon no encontrado");
        }

        const data = await res.json();
        console.log(data);
      } catch (error) {
        console.error("Verifique el nombre del Pókemon e intente nuevamente");
      }
    }

    namePokemon();
    break;

  case "b":
    //b. Obtener habilidades de un pokemon especifico por nombre.

    async function abilityPokemon() {
      try {
        const pokeName = prompt("Ingrese nombre del Pókemon").toLowerCase();
        console.log(pokeName);
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${pokeName}`,
        );

        if (!res.ok) {
          throw new Error("Pókemon no encontrado");
        }

        const data = await res.json();
        const abilities = data.abilities.map((a) => a.ability.name);
        console.log(abilities);
      } catch (error) {
        console.error("Verifique el nombre del Pókemon e intente nuevamente");
      }
    }

    abilityPokemon();
    break;

  case "c":
    // c. Obtener información sobre un tipo específico de Pokémon (por ejemplo, agua)

    async function typePokemon() {
      try {
        const typeName = prompt(
          "Ingrese nombre del Tipo de Pókemon",
        ).toLowerCase();
        console.log(typeName);
        const res = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`);

        if (!res.ok) {
          throw new Error("Pókemon no encontrado");
        }

        const data = await res.json();
        const pokemonOfType = data.pokemon.map((p) => p.pokemon.name);
        console.log(pokemonOfType);
      } catch (error) {
        console.error("Verifique el nombre del Pókemon e intente nuevamente");
      }
    }

    typePokemon();
    break;

  case "d":
    // d. Obtener una lista de los primeros 50 Pokémon
    async function first50Pokemon() {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
        if (!res.ok) {
          throw new Error("Error al obtener los Pokémon");
        }
        const data = await res.json();
        const pokemonList = data.results.map((p) => p.name);
        console.log(pokemonList);
      } catch (error) {
        console.error("Error:", error.message);
      }
    }

    first50Pokemon();
    break;

  default:
    console.log("Opción no válida. Por favor, elija a, b, c o d.");
}
