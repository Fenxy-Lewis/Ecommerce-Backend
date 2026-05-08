const express = require("express");
const app = express();
const port = 3000;
const db = require("./src/models");
const cors = require("cors");
const corsOptions = require("./src/config/cors");
// Security Middleware
const helmet = require("helmet");
const {
  helmetConfig,
  globalLimiter,
  authLimiter,
  apiLimiter,
} = require("./src/config/security.config");

// use helmet Middleware
app.use(helmet(helmetConfig));
// use rateLimit Middleware for all requests
app.use(globalLimiter);
// use cors Middleware
app.use(cors(corsOptions));
// use body parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
db.sequelize
  .authenticate()
  .then(() => console.log("✅ Database connected successfully. Damm broh...!"))
  .catch((e) => console.error("❌ Unable to connect to the database:", e));

// Router
const authRouter = require("./src/routes/authRouter.js");
const productRouter = require("./src/routes/productRouter.js");
const categoryRouter = require("./src/routes/categoryRouter.js");
app.use("/api/v1/auth", apiLimiter, authRouter);
app.use("/api/v1/product", apiLimiter, productRouter);
app.use("/api/v1/category", apiLimiter, categoryRouter);

app.listen(port, () => {
  console.log(`Hey Sereyvorth Your App is running at http://localhost:${port}`);
});
