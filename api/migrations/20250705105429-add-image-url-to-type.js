"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("type", "image_url", {
      type: Sequelize.STRING,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("type", "image_url");
  },
};
