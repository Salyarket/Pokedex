"use strict";

export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn("pokemon", "image_url", {
    type: Sequelize.STRING,
    allowNull: true,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.removeColumn("pokemon", "image_url");
}
