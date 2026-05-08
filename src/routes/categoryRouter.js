const router = require("express").Router();
const {
  createCategory,
  deleteCategory,
  getCategory,
  updateCategory,
} = require("../controllers/categoryController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/add-category", authMiddleware, createCategory);
router.delete("/delete-category/:id", authMiddleware, deleteCategory);
router.put("/update-category/:id", authMiddleware, updateCategory);
router.get("/get-category", authMiddleware, getCategory);

module.exports = router;
