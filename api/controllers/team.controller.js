import { Pokemon } from "../models/pokemon.model.js";
import { StatusCodes } from "http-status-codes";
import { Team } from "../models/team.model.js";
import { TeamPokemon } from "../models/team-pokemon.model.js";
import { User } from "../models/user.model.js";

export async function getAll(req, res) {
  try {
    const teams = await Team.findAll({});
    return res.json(teams);
  } catch (error) {
    console.error("Erreur pour les attrapez tous ! :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function create(req, res) {
  try {
    const teamData = { ...req.body, user_id: req.user.id };
    const team = await Team.create(teamData);
    return res.status(StatusCodes.CREATED).json(team);
  } catch (error) {
    // SequelizeUniqueConstraintError = tentative de doublon sur un champ unique.
    if (error.name === "SequelizeUniqueConstraintError") {
      let errorMsg = "Duplicate entry";
      if (error.errors && error.errors.length > 0) {
        errorMsg = error.errors[0].message;
      }
      return res.status(StatusCodes.CONFLICT).json({
        error: errorMsg,
      });
    }
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function getById(req, res) {
  try {
    const team = await Team.findByPk(req.params.id, {
      include: User,
    });
    if (!team) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    return res.status(StatusCodes.OK).json(team);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'équipe :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function deleteById(req, res) {
  try {
    const team = await Team.findByPk(req.params.id);
    if (!team) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    if (team.user_id !== req.user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "Action non autorisée." });
    }
    await team.destroy();
    return res.status(StatusCodes.NO_CONTENT).end();
  } catch (error) {
    console.error("Erreur lors de la suppression de l'équipe :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function update(req, res) {
  try {
    const team = await Team.findByPk(req.params.id);
    if (!team) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    if (team.user_id !== req.user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "Action non autorisée." });
    }
    const [updatedCount, updatedTeams] = await Team.update(req.body, {
      where: { id: req.params.id },
      returning: true,
    });
    if (updatedCount === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    return res.json(updatedTeams[0]);
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'équipe :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}

export async function addPokemon(req, res) {
  const team_id = req.params.id;
  const { pokemon_id } = req.body;
  try {
    const team = await Team.findByPk(team_id);
    if (!team) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    if (team.user_id !== req.user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "Action non autorisée." });
    }
    const pokemon = await Pokemon.findByPk(pokemon_id);
    if (!pokemon) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Pokemon non trouvé !" });
    }
    const alreadyInTeam = await TeamPokemon.findOne({
      where: { team_id, pokemon_id },
    });
    if (alreadyInTeam) {
      return res
        .status(StatusCodes.CONFLICT)
        .json({ error: "Ce pokémon est déjà dans l'équipe" });
    }
    await team.addPokemon(pokemon);
    return res
      .status(StatusCodes.CREATED)
      .json({ message: "Pokemon ajouté à l'équipe !" });
  } catch (error) {
    console.error("Erreur lors de l'ajout du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur." });
  }
}

export async function removePokemon(req, res) {
  const team_id = req.params.id;
  const pokemon_id = req.params.pokemon_id;
  try {
    const team = await Team.findByPk(team_id);
    if (!team) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    if (team.user_id !== req.user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "Action non autorisée." });
    }
    const pokemon = await Pokemon.findByPk(pokemon_id);
    if (!pokemon) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Pokemon non trouvé !" });
    }
    await team.removePokemon(pokemon);
    return res
      .status(StatusCodes.CREATED)
      .json({ message: "Pokemon retiré de l'équipe !" });
  } catch (error) {
    console.error("Erreur lors de la suppression du Pokémon :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur." });
  }
}

export async function getPokemonsFromTeam(req, res) {
  try {
    const pokemonTeam = await Team.findByPk(req.params.team_id, {
      include: Pokemon,
    });
    if (!pokemonTeam) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Equipe non trouvée !" });
    }
    return res.status(StatusCodes.OK).json(pokemonTeam);
  } catch (error) {
    console.error("Erreur lors de la récupération de l'équipe :", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}
