import { Pokemon } from "./pokemon.model.js";
import { PokemonType } from "./pokemon-type.model.js";
import { Team } from "./team.model.js";
import { TeamPokemon } from "./team-pokemon.model.js";
import { Type } from "./type.model.js";
import { User } from "./user.model.js";

Pokemon.belongsToMany(Type, {
  through: PokemonType,
  foreignKey: "pokemon_id",
  otherKey: "type_id",
  onDelete: "CASCADE",
});
Pokemon.belongsToMany(Team, {
  through: TeamPokemon,
  foreignKey: "pokemon_id",
  otherKey: "team_id",
  onDelete: "CASCADE",
});

Team.belongsToMany(Pokemon, {
  through: TeamPokemon,
  foreignKey: "team_id",
  otherKey: "pokemon_id",
  onDelete: "CASCADE",
});

Type.belongsToMany(Pokemon, {
  through: PokemonType,
  foreignKey: "type_id",
  otherKey: "pokemon_id",
  onDelete: "CASCADE",
});

User.hasMany(Team, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
});

Team.belongsTo(User, {
  foreignKey: "user_id",
});

export { Pokemon, Team, Type, User, TeamPokemon, PokemonType };
