import { Pokemon } from "../models/pokemon.model.js";
import { Type } from "../models/type.model.js";
import { StatusCodes } from "http-status-codes";

export async function getAll(req, res) {
  try {
    const types = await Type.findAll({});
    return res.json(types);
  } catch (error) {
    console.error("Erreur pour les attrapez tous ! :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function getById(req, res) {
  try {
    const type = await Type.findByPk(req.params.id, {
      include: {
        model: Pokemon,
        through: { attributes: ["pokemon_id", "type_id"] }, // On utilise through pour contrôler quels attributs de la table de jointure sont inclus ou exclus dans les résultats de la requête
      },
    });

    if (!type) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Type non trouvé !" });
    }
    res.status(StatusCodes.OK).json(type);
  } catch (error) {
    console.log("Erreur dans la récupération des Pokémons du type: ", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}
