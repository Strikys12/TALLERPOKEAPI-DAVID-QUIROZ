
const prompt = require("prompt-sync")();



async function buscarPokemon(nombre) {

    const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        console.log("Error!!, no se encontro el pokemón.\nStatus: ", respuesta.status)
        return null;
    }

    return await respuesta.json();

}


async function mostrarFicha(objetoPokemon) {
    const datos = await objetoPokemon;

    if (datos === null) {
        console.log("No hay nada que mostrar")
        return;
    }


    console.log("POKEMÓN: " + datos.name.toUpperCase() + "\n#" + datos.id);
    console.log("\n");


    let listaTipos = []

    console.log("---TIPO DE POKEMON---")
    for (let i = 0; i < datos.types.length; i++) {
        listaTipos.push(datos.types[i].type.name.toUpperCase());

    }
    console.log(listaTipos.join(" / "));

    const altura = datos.height * 10
    const peso = datos.weight / 10

    console.log("ALTURA: " + altura + " CM")
    console.log("PESO: " + peso + " KG")

    console.log("\n")

    console.log("---STATS---")
    for (let i = 0; i < datos.stats.length; i++) {
        console.log(datos.stats[i].stat.name + ": " + datos.stats[i].base_stat)

    }

    console.log("\n")
    console.log("---ABILITIES---")
    for (let i = 0; i < datos.abilities.length; i++) {
        let nombreHabilidad = datos.abilities[i].ability.name;

        if (datos.abilities[i].is_hidden) {
            nombreHabilidad = nombreHabilidad + " (Habilidad oculta)"
        }

        console.log(nombreHabilidad)

    }
    console.log("\n")

}

function obtenerStat(datos, nombreStat) {
    for (let i = 0; i < datos.stats.length; i++) {
        if (datos.stats[i].stat.name === nombreStat) {
            return datos.stats[i].base_stat
        }
    }
    return null;
}

async function compararPokemon(nombre1, nombre2, stat) {
    const poke1 = await buscarPokemon(nombre1);
    const poke2 = await buscarPokemon(nombre2);

    if (poke1 === null || poke2 === null) {
        console.log("No se puede comparar")
        return;
    }

    const valor1 = obtenerStat(poke1, stat)
    const valor2 = obtenerStat(poke2, stat)

    if (valor1 === null || valor2 === null) {
        console.log("\nStat " + "" + stat + "" + " no disponible.")
        console.log("Las stats disponibles son: Hp, attack, defensa, special-attack, special-defense, speed")
        return;

    }
    console.log("\n")

    console.log("---COMPARANDO!! " + stat.toUpperCase() + "---")
    console.log(poke1.name.toUpperCase() + ": " + valor1 + " " + stat)
    console.log(poke2.name.toUpperCase() + ": " + valor2 + " " + stat)

    if (valor1 > valor2) {
        console.log("¡¡GANADOR " + poke1.name.toUpperCase() + "!!")
    }
    else if (valor2 > valor1) {
        console.log("¡¡GANADOR " + poke2.name.toUpperCase() + "!!")
    }
    else {
        console("EMPATE!!")
    }
}


async function pokemonMasFuerte(listaNombres, stat) {
    let mejorNombre = "";
    let mejorValor = -1;

    for (let i = 0; i < listaNombres.length; i++) {
        const nombreActual = listaNombres[i];
        const pokemon = await buscarPokemon(nombreActual);

        if (pokemon === null) {
            continue;
        }

        const valorStat = obtenerStat(pokemon, stat);

        if (valorStat === null) {
            continue;
        }

        if (valorStat > mejorValor) {
            mejorValor = valorStat;
            mejorNombre = pokemon.name;
        }
    }


    if (mejorValor === -1) {
        console.log("\n=================================");
        console.log("No se pudo determinar ningún ganador.");
        console.log("Verifica que la stat sea válida o que la lista no esté vacía.");
        console.log("=================================");
        return null;
    }


    console.log("\n=================================");
    console.log("¡EL POKÉMON MÁS FUERTE EN " + stat.toUpperCase() + " ES!");
    console.log("Ganador: " + mejorNombre.toUpperCase() + " (Valor: " + mejorValor + ")");
    console.log("\n---Ficha técnica:---");

    // Ahora es seguro llamar a mostrarFicha porque mejorNombre tiene datos
    await mostrarFicha(buscarPokemon(mejorNombre));

    console.log("=================================");
    return mejorNombre;
}



const miEquipo = ["pikachu", "charizard", "blastoise", "charmander", "snorlax", "chikorita"];


pokemonMasFuerte(miEquipo, "special-attack");



// compararPokemon("snorlax", "machamp", "hp");


// compararPokemon("steelix", "gengar", "defense");


// compararPokemon("pikachu", "charizard", "fuerza");

