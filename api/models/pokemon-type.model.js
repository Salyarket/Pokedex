import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize-client.js";

export class PokemonType extends Model {}

PokemonType.init(
  {
    pokemon_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "PokemonType",
    tableName: "pokemon_type",
    timestamps: false,
  }
);
