import { scryptSync, timingSafeEqual, randomBytes } from "crypto";

export const scrypt = {
  // Génération du sel aléatoire et hashage pour chaque mot de passe
  hash: (password) => {
    const salt = randomBytes(16).toString("hex");
    // Je crée le hash du mot de passe 64 caractères de long,
    const buf = scryptSync(password, salt, 64, {
      N: 131072,
      maxmem: 134220800,
    });
    // Je convertis le Buffer en string hexa et je concatène la string obtenue (le hash) et le sel, c'est ça que j'insère en BDD.
    return `${buf.toString("hex")}.${salt}`;
  },

  // Séparation les hashes et sels stockées, "rehash" au besoin et compare 2 hashes
  compare: (plainTextpassword, hash) => {
    // split() retourne un tableau que je destructure pour obtenir le hash et le sel
    const [hashedPassword, salt] = hash.split(".");
    // Je créé un buffer : une sorte de tableau de caractères que peut analyser l'algo scrypt
    const hashedPasswordBuf = Buffer.from(hashedPassword, "hex");
    // Je hashe le mot de passe reçu du req.body avec le sel du mot de passe que j'ai en BDD
    const clearPasswordBuffer = scryptSync(plainTextpassword, salt, 64, {
      N: 131072,
      maxmem: 134220800,
    });

    // Je compare les deux mots de passe avec timingSafeEqual
    return timingSafeEqual(hashedPasswordBuf, clearPasswordBuffer);
  },
};
