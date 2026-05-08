"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Orders extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Orders.hasMany(models.orderDetails, {
        foreignKey: "orderId",
        as: "orderDetails",
      });
      Orders.belongsTo(models.Customers, {
        foreignKey: "customerId",
        as: "customers",
      });
    }
  }
  Orders.init(
    {
      customerId: DataTypes.INTEGER,
      orderNumber: DataTypes.STRING,
      total: DataTypes.DECIMAL,
      discount: DataTypes.DECIMAL,
      orderDate: DataTypes.DATE,
      location: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Orders",
    },
  );
  return Orders;
};
