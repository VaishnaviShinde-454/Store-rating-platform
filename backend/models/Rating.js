const { DataTypes } = require("sequelize");

const sequelize = require("../config/db");

const Rating = sequelize.define("Rating", {

  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  store_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Rating;