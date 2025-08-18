// on importe Joi pour la validation des données
import Joi from "joi";
// on importe la fonction checkBody pour vérifier que le body contient bien toutes les infos
import { checkBody } from "../utils/common.util.js";

export function createPokemon(req, res, next) {
  const createPokemonSchema = Joi.object({
    name: Joi.string().required(),
    hp: Joi.number().integer().required(),
    atk: Joi.number().integer().required(),
    def: Joi.number().integer().required(),
    atk_spe: Joi.number().integer().required(),
    def_spe: Joi.number().integer().required(),
    speed: Joi.number().integer().required(),
    image_url: Joi.string().uri(),
  }).min(1);
  checkBody(createPokemonSchema, req.body, res, next);
}

export function updatePokemon(req, res, next) {
  const updatePokemonSchema = Joi.object({
    name: Joi.string().required(),
    hp: Joi.number().integer().required(),
    atk: Joi.number().integer().required(),
    def: Joi.number().integer().required(),
    atk_spe: Joi.number().integer().required(),
    def_spe: Joi.number().integer().required(),
    speed: Joi.number().integer().required(),
    image_url: Joi.string().uri().required(),
  });
  checkBody(updatePokemonSchema, req.body, res, next);
}
