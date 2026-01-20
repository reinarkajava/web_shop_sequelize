const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Cart = sequelize.define("Cart", {
}, {
  tableName: "carts",
  timestamps: true
});

module.exports = Cart;
