import { Router } from "express";
import {
  getAll,
  create,
  getById,
  deleteById,
  update,
  removePokemon,
  addPokemon,
  getPokemonsFromTeam,
} from "../controllers/team.controller.js";
import { createTeam, updateTeam } from "../middlewares/team.middleware.js";
import { authenticate } from "../middlewares/user.middleware.js";

const router = Router();

router.get("/", getAll);
router.get("/:id", getById); // publique
router.post("/", authenticate, createTeam, create); // protégée
router.patch("/:id", authenticate, updateTeam, update); // protégée
router.delete("/:id", authenticate, deleteById); // protégée

// Consulter les Pokémons d'une équipe
router.get("/:team_id/pokemons", authenticate, getPokemonsFromTeam); // protégée
// Ajouter ou supprimer un Pokémon d'une équipe
router.post("/:team_id/pokemons/:pokemon_id", authenticate, addPokemon); // protégée
router.delete("/:team_id/pokemons/:pokemon_id", authenticate, removePokemon); // protégée

export default router;
