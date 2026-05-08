const jwt = require("jsonwebtoken");
const { User } = require("../models");

const authMiddleware = async (req, res, next) => {
  try {
    // Get Token from Header
    const authHeader = req.headers?.authorization;
    // Check Token is present or not
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("No Token Provided.");
      return res.status(401).json({
        success: false,
        message: "Token Unauthorized",
      });
    }
    // Split Token from Bearer
    const token = authHeader.split(" ")[1];
    console.log("My Token: ", token);
    // Verify Token with Secret Key
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    console.log("My Verify Token: ", verifyToken);
    req.user = verifyToken;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// export Middleware
module.exports = {
  authMiddleware,
};
