import { Router } from "express";
import {
  getAll,
  create,
  getById,
  deleteById,
  update,
} from "../controllers/pokemon.controller.js";
import {
  createPokemon,
  updatePokemon,
} from "../middlewares/pokemon.middleware.js";
import { authenticate } from "../middlewares/user.middleware.js";

const router = Router();

router.get("/", getAll); // publique
router.get("/:id", getById); // publique
router.post("/", authenticate, createPokemon, create); // protégée
router.patch("/:id", authenticate, updatePokemon, update); // protégée
router.delete("/:id", authenticate, deleteById); // protégée

export default router;
