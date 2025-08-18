import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

export const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: console.log, // J'active le logging pour voir ce qui se passe
});

sequelize
  .sync({ alter: false })
  .then(() => console.log("🤩 Tables synchronisées"))
  .catch((err) => console.error("🚨 Erreur synchronisation :", err));
