import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize-client.js";

export class TeamPokemon extends Model {}

TeamPokemon.init(
  {
    pokemon_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    team_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "TeamPokemon",
    tableName: "team_pokemon",
    timestamps: false,
  }
);
