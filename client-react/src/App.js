import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.js";
import Layout from "./components/Layout.js";
import Pokemon from "./pages/Pokemon.js";
import PokemonId from "./pages/Pokemon.js";
import Login from "./auth/Login.js";
import Register from "./auth/Register.js";
import Team from "./pages/Team.js";
import TeamPokemon from "./pages/TeamPokemon.js";
import Type from "./pages/Type.js";
import TypeId from "./pages/Type.js";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} /> {/* path="/" */}
          <Route path="pokemon" element={<Pokemon />} />
          <Route path="pokemon/:id" element={<PokemonId />} />
          <Route path="type" element={<Type />} />
          <Route path="type/:id" element={<TypeId />} />
          <Route path="team" element={<Team />} />
          <Route path="/team/:team_id/pokemons" element={<TeamPokemon />} />
          <Route path="user/login" element={<Login />} />
          <Route path="user/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
