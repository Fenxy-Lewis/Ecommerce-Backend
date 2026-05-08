"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class productExpires extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association her
      productExpires.belongsTo(models.Product, {
        foreignKey: "productId",
        as: "product",
      });
    }
  }
  productExpires.init(
    {
      productId: DataTypes.INTEGER,
      expiryDate: DataTypes.DATE,
      batchNumber: DataTypes.STRING,
      isNotified: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "productExpires",
    },
  );
  return productExpires;
};
