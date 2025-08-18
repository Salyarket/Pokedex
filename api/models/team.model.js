import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize-client.js";

export class Team extends Model {}

Team.init(
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: DataTypes.STRING,
  },
  {
    sequelize,
    modelName: "Team",
    tableName: "team",
    timestamps: false,
  }
);
