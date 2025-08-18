import { sequelize } from "./models/sequelize-client.js";
import { Pokemon } from "./models/pokemon.model.js";

async function test() {
  try {
    await sequelize.authenticate();
    console.log("Connexion OK");

    const pokemons = await Pokemon.findAll();
    console.log(
      "Pokemons:",
      pokemons.map((p) => p.toJSON())
    );
  } catch (err) {
    console.error("Erreur test:", err);
  } finally {
    await sequelize.close();
  }
}

test();
