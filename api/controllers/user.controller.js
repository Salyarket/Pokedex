import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { User } from "../models/user.model.js";
import { scrypt } from "../utils/scrypt.js";

// inscription
export async function register(req, res) {
  const { username, email, password } = req.body;
  try {
    const hashedPassword = scrypt.hash(password);

    // Je créé le user en BDD
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    return res.status(StatusCodes.CREATED).json(user);
  } catch (error) {
    console.error("Erreur register:", error);
    if (error.name === "SequelizeUniqueConstraintError") {
      let errorMsg = "Duplicate entry";
      if (error.errors.length > 0) {
        errorMsg = error.errors[0].message;
      }
      return res.status(StatusCodes.CONFLICT).json({
        error: errorMsg,
      });
    }
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur interne de serveur" });
  }
}

// Vérif du mdp et génération du token jwt
export async function login(req, res) {
  const { username, email, password } = req.body;

  try {
    const user = await User.findOne({
      // si username existe, sinon => email
      where: username ? { username } : { email },
    });

    // Si le mdp correspond au hash
    if (user && scrypt.compare(password, user.password)) {
      // => authentification OK
      // Je crée un token jwt
      const token = jwt.sign({ user_id: user.id }, process.env.JWT_TOKEN, {
        expiresIn: 60 * 30,
      });
      // Je renvoie le token à l'utilisateur
      return res.status(StatusCodes.OK).json({ token: token });
    } else {
      // Sinon l'authentification est KO
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "couple identifiant / mot de passe incorrect" });
    }
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Merci de réessayer ultérieurement" });
  }
}

// récupérer les infos du user et vérifier si le token est encore valide
export async function me(req, res) {
  try {
    const user = await User.findByPk(req.user_id, {
      attributes: ["id", "username", "email"],
    });
    if (!user) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Utilisateur non trouvé" });
    }
    return res.status(StatusCodes.OK).json(user);
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Erreur serveur" });
  }
}
