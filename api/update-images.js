import "./models/sequelize-client.js";
import { Pokemon } from "./models/pokemon.model.js";

function padId(id) {
  return id.toString().padStart(3, "0");
}

async function updateImages() {
  try {
    const pokemons = await Pokemon.findAll();

    for (const p of pokemons) {
      const image_url = `https://www.pokemon.com/static-assets/content-assets/cms2/img/pokedex/detail/${padId(
        p.id
      )}.png`;
      await p.update({ image_url: image_url });
      console.log(`Pokémon ${p.name} mis à jour avec l'image ${image_url}`);
    }

    console.log("Mise à jour des URLs terminée.");
    process.exit(0); // fin du script
  } catch (error) {
    console.error("Erreur lors de la mise à jour :", error);
    process.exit(1);
  }
}

updateImages();
