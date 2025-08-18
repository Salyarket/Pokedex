import express from "express";
import "./models/associations.js";
import homeRoutes from "./routes/home.routes.js";
import pokemonRoutes from "./routes/pokemon.routes.js";
import teamRoutes from "./routes/team.routes.js";
import typeRoutes from "./routes/type.routes.js";
import userRoutes from "./routes/user.routes.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "http://localhost:3000", // autorise uniquement React
    credentials: true, // si on fait des requêtes avec des cookies (à mettre en place)
  })
);

app.use(express.json());

app.use("/user", userRoutes);
app.use("/", homeRoutes);
app.use("/pokemon", pokemonRoutes);
app.use("/team", teamRoutes);
app.use("/type", typeRoutes);

app.listen(PORT, () => {
  console.log(`App is running on port ${PORT} 🔥`);
});
