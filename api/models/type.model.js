import { DataTypes, Model } from "sequelize";
import { sequelize } from "./sequelize-client.js";

export class Type extends Model {}

Type.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    image_url: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    modelName: "Type",
    tableName: "type",
    timestamps: false,
  }
);
