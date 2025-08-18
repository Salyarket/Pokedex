import { checkBody } from "../utils/common.util.js";
import Joi from "joi";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { User } from "../models/user.model.js";

export function authenticate(req, res, next) {
  const userHeader = req.headers.authorization;
  if (!userHeader || !userHeader.startsWith("Bearer")) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ error: "Mot de passe manquant !" });
  }
  const token = userHeader.split(" ")[1]; // Je récupère le token qui se trouve dans la 2ème partie après l'espace.
  console.log(token);

  try {
    const dataDecoded = jwt.verify(token, process.env.JWT_TOKEN);
    console.log(dataDecoded);
    req.user = { id: dataDecoded.user_id };

    next();
  } catch (error) {
    res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ error: "Mot de passe invalide ou expiré" });
  }
}

export function validateUserCreation(req, res, next) {
  const userSchema = Joi.object({
    username: Joi.string().required(),
    email: Joi.string().required(),
    password: Joi.string().required(),
  });
  checkBody(userSchema, req.body, res, next);
}
