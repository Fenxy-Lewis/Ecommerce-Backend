const { categoryDTO } = require("../dto/category.dto");
const { Category, Product, Image } = require("../models");
const { Op, Model } = require("sequelize");

// API Create Category
const createCategory = async (req, res) => {
  try {
    const categoryData = categoryDTO(req.body);
    if (!categoryData.categoryName) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }
    const existCategory = await Category.findOne({
      where: { categoryName: categoryData.categoryName },
    });
    if (existCategory) {
      return res.status(400).json({
        success: false,
        message: "Category is exist",
      });
    }
    const categoryCreated = await Category.create(categoryData);
    res.status(200).json({
      success: true,
      message: "Category created successfully",
      data: categoryCreated,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
// API Delete Categry
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    // find Category
    const findCategory = await Category.findByPk(id);
    if (!findCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }
    await findCategory.destroy();
    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// API Update Category
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const categoryData = categoryDTO(req.body);
    if (!categoryData.categoryName) {
      return res.status(400).json({
        success: false,
        message: "Category Name is Required",
      });
    }
    const findCategory = await Category.findByPk(id);
    if (!findCategory) {
      return res.status(404).json({
        success: false,
        message: "Category is Not found broh...",
      });
    }
    const categoryUodated = await Category.update(categoryData);
    if (!categoryUodated) {
      return res.status(404).json({
        success: false,
        message: "Category is Not Updated",
      });
    }
    res.status(200).json({
      success: true,
      message: "Category is Updated Successfully",
      data: categoryUodated,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// API Get Category with Pagination and Search
const getCategory = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "" } = req.query;
    page = Math.max(1, parseInt(page));
    limit = Math.min(100, parseInt(limit));
    let offset = (page - 1) * limit;

    const { count, rows } = await Category.findAndCountAll({
      // ✅ await
      where: {
        categoryName: {
          [Op.iLike]: `%${search}%`,
        },
      },
      include: [
        {
          model: Product, // ✅ lowercase 'm'
          as: "products",
        },
      ],
      limit,
      offset,
      order: [["id", "DESC"]], // ✅ nested array
    });

    return res.status(200).json({
      success: true,
      message: "Get All Category",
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
module.exports = {
  createCategory,
  deleteCategory,
  getCategory,
  updateCategory,
};
