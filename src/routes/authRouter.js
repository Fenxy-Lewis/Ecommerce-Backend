const router = require("express").Router();
const {
  register,
  loginUser,
  getUser,
} = require("../controllers/authController.js");
const validator = require("../middleware/validate.js");
const {
  registerSchema,
  loginSchema,
} = require("../validators/authValidator.js");
const { authMiddleware } = require("../middleware/authMiddleware.js");

router.post("/register", validator(registerSchema), register);
router.post("/login", validator(loginSchema), loginUser);
router.get("/get-user", authMiddleware, getUser);

// protected — ត្រូវ token
router.get("/me", authMiddleware, (req, res) => {
  res.json({ success: true, data: req.user });
});

// export router
module.exports = router;
