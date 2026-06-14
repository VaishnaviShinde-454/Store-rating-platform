const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "store_rating_db",
  "root",
  "Vaishu@3456",
  {
    host: "localhost",
    dialect: "mysql",
    port: 3307
  }
);

module.exports = sequelize;