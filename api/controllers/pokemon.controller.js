import { sequelize } from "../models/sequelize-client.js";
import { Pokemon } from "../models/pokemon.model.js";
import { Type } from "../models/type.model.js";
import { StatusCodes } from "http-status-codes";

export async function getAll(req, res) {
  try {
    const pokemons = await Pokemon.findAll({});
    return res.json(pokemons);
  } catch (error) {
    console.error("Erreur pour les attrapez tous ! :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function create(req, res) {
  const transaction = await sequelize.transaction();

  try {
    const { typeIds, ...pokemonData } = req.body;

    // Créer le Pokémon
    const pokemon = await Pokemon.create(pokemonData, { transaction });

    // Associer les types au Pokémon si des typeIds sont fournis
    if (typeIds && typeIds.length > 0) {
      await pokemon.setTypes(typeIds, { transaction });
    }

    await transaction.commit();
    return res.status(StatusCodes.CREATED).json(pokemon);
  } catch (error) {
    await transaction.rollback();

    // Gérer les erreurs de contrainte unique
    if (error.name === "SequelizeUniqueConstraintError") {
      let errorMsg = "Entrée dupliquée";
      if (error.errors && error.errors.length > 0) {
        errorMsg = error.errors[0].message;
      }
      return res.status(StatusCodes.CONFLICT).json({
        error: errorMsg,
      });
    }

    console.error("Erreur lors de la création du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function getById(req, res) {
  try {
    const pokemon = await Pokemon.findByPk(req.params.id, {
      include: Type,
    });

    if (!pokemon) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Pokémon non trouvé !" });
    }

    res.status(StatusCodes.OK).json(pokemon);
  } catch (error) {
    console.error("Erreur lors de la récupération du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function deleteById(req, res) {
  try {
    const deletedCount = await Pokemon.destroy({
      where: { id: req.params.id },
    });

    if (deletedCount === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Pokémon non trouvé !" });
    }

    return res.status(StatusCodes.NO_CONTENT).end();
  } catch (error) {
    console.error("Erreur lors de la suppression du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function update(req, res) {
  try {
    const { typeIds, ...pokemonData } = req.body;

    const pokemon = await Pokemon.findByPk(req.params.id);
    if (!pokemon) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Pokémon non trouvé !" });
    }

    // Mettre à jour les données du Pokémon
    await pokemon.update(pokemonData);

    // Mettre à jour les types
    if (typeIds && Array.isArray(typeIds)) {
      await pokemon.setTypes(typeIds);
    }

    // Récupérer le Pokémon avec les types mis à jour
    const updatedPokemon = await Pokemon.findByPk(req.params.id, {
      include: Type,
    });

    return res.json(updatedPokemon);
  } catch (error) {
    console.error("Erreur lors de la mise à jour du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}
