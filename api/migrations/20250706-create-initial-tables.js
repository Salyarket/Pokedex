"use strict";

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("pokemon", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: Sequelize.STRING(255),
      allowNull: false,
      unique: true,
    },
    hp: { type: Sequelize.INTEGER, allowNull: false },
    atk: { type: Sequelize.INTEGER, allowNull: false },
    def: { type: Sequelize.INTEGER, allowNull: false },
    atk_spe: { type: Sequelize.INTEGER, allowNull: false },
    def_spe: { type: Sequelize.INTEGER, allowNull: false },
    speed: { type: Sequelize.INTEGER, allowNull: false },
  });

  await queryInterface.createTable("type", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: { type: Sequelize.STRING(255), allowNull: false },
    color: { type: Sequelize.STRING(7), allowNull: false },
  });

  await queryInterface.createTable("user", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    username: {
      type: Sequelize.STRING(255),
      allowNull: false,
      unique: true,
    },
    email: {
      type: Sequelize.STRING(255),
      allowNull: false,
      unique: true,
    },
    password: { type: Sequelize.STRING(255), allowNull: false },
  });

  await queryInterface.createTable("team", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    user_id: {
      type: Sequelize.INTEGER,
      references: { model: "user", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      allowNull: true,
    },
    name: { type: Sequelize.STRING(255), allowNull: false },
    description: { type: Sequelize.TEXT },
  });

  await queryInterface.createTable("pokemon_type", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    pokemon_id: {
      type: Sequelize.INTEGER,
      references: { model: "pokemon", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      allowNull: false,
    },
    type_id: {
      type: Sequelize.INTEGER,
      references: { model: "type", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      allowNull: false,
    },
  });

  await queryInterface.createTable("team_pokemon", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    pokemon_id: {
      type: Sequelize.INTEGER,
      references: { model: "pokemon", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      allowNull: false,
    },
    team_id: {
      type: Sequelize.INTEGER,
      references: { model: "team", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
      allowNull: false,
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("team_pokemon");
  await queryInterface.dropTable("pokemon_type");
  await queryInterface.dropTable("team");
  await queryInterface.dropTable("user");
  await queryInterface.dropTable("type");
  await queryInterface.dropTable("pokemon");
}
