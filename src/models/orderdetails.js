"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class orderDetails extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      orderDetails.belongsTo(models.Orders, {
        foreignKey: "orderId",
        as: "orders",
      });

      orderDetails.belongsTo(models.Product, {
        foreignKey: "productId",
        as: "product",
      });
    }
  }
  orderDetails.init(
    {
      orderId: DataTypes.INTEGER,
      productId: DataTypes.INTEGER,
      productName: DataTypes.STRING,
      productPrice: DataTypes.DECIMAL,
      qty: DataTypes.INTEGER,
      amount: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "orderDetails",
    },
  );
  return orderDetails;
};
