const router = require("express").Router();
const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.get("/get-product", authMiddleware, getProducts);
router.post("/add-product", authMiddleware, addProduct);
router.put("/update-product/:id", authMiddleware, updateProduct);
router.delete("/delete-product/:id", authMiddleware, deleteProduct);

module.exports = router;
