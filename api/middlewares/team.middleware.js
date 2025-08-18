// on importe Joi pour la validation des données
import Joi from "joi";
// on importe la fonction checkBody pour vérifier que le body contient bien toutes les infos
import { checkBody } from "../utils/common.util.js";

export function createTeam(req, res, next) {
  const createTeamSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
  });
  checkBody(createTeamSchema, req.body, res, next);
}

export function updateTeam(req, res, next) {
  const updateTeamSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
  });
  checkBody(updateTeamSchema, req.body, res, next);
}
