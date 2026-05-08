const { createProductDTO } = require("../dto/product.dto");
const { Product, Category, Image } = require("../models");
const { Op } = require("sequelize");

// Route Get Product and Pagination with Sequelize
const getProducts = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;
    page = Math.max(1, parseInt(page));
    limit = Math.min(100, parseInt(limit));
    let offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      where: {
        productName: { [Op.iLike]: `%${search}%` },
      },
      include: [
        {
          model: Category,
          as: "category",
        },
        {
          model: Image,
          as: "images",
        },
      ],
      limit,
      offset,
      order: [["id", "DESC"]],
    });

    res.status(200).json({
      success: true,
      message: "Get all products successfully",
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        hasNextPage: page < Math.ceil(count / limit),
        hasPrevPage: page > 1,
        nextPage: page < Math.ceil(count / limit) ? page + 1 : null,
        prevPage: page > 1 ? page - 1 : null,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
// Route Create Product to Database with Sequelize
const addProduct = async (req, res) => {
  try {
    const productData = createProductDTO(req.body);
    if (
      !productData.productName ||
      !productData.categoryId ||
      !productData.qty ||
      !productData.price ||
      !productData.description ||
      !productData.isActive
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }
    const existingProduct = await Product.findOne({
      where: { productName: productData.productName },
    });
    // Check Product exist or not in DB
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already exists in System.",
      });
    }
    // Create Product
    const productCreated = await Product.create(productData);
    return res.status(200).json({
      success: true,
      message: "Product Created Successfully.",
      data: productCreated,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
// API Delete product by ID
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(401).json({
        success: false,
        message: "Product not found...!",
      });
    }
    // Delete Product
    await product.destroy();
    return res.status(200).json({
      success: true,
      message: "Product deleted successfully...!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
// API Update product by ID
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const productDataUpdate = createProductDTO(req.body);
    if (
      !productDataUpdate.productName ||
      !productDataUpdate.categoryId ||
      !productDataUpdate.description ||
      !productDataUpdate.price ||
      !productDataUpdate.qty ||
      !productDataUpdate.isActive
    ) {
      return res.status(400).json({
        success: false,
        message:
          "At least one field (productName, description,price, qty) is required to update a product",
      });
    }
    const findProduct = await Product.findByPk(id);
    if (!findProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found...!",
      });
    }
    // Update product
    const productUpdated = await findProduct.update(productDataUpdate);
    res.status(200).json({
      success: true,
      message: "Product Updated Successfully.",
      data: productUpdated,
    });
  } catch (error) {}
};

module.exports = { getProducts, addProduct, deleteProduct, updateProduct };
