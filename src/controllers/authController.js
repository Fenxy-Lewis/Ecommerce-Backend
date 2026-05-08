const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

// User Register
const register = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      username,
      password,
      isActive = true,
    } = req.body;
    if (!firstName || !lastName || !email || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check Email has or not
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }
    // hash password
    const saltRound = 10;
    const hashPassword = await bcrypt.hash(password, saltRound);

    // create user to db
    const user = await User.create({
      firstName,
      lastName,
      email,
      username,
      password: hashPassword,
      isActive,
    });
    res.status(200).json({
      success: true,
      message: "User Created Successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get User
const getUser = async (req, res) => {
  try {
    const { firstName, lastName, email, username, isActive = true } = req.body;

    const user = await User.findAll();
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
      success: true,
      data: user,
      message: "User Fetched Successfully",
    });
  } catch (error) {}
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("password not match");
      return res.status(401).json({
        success: false,
        message: "Password not match",
      });
    }
    // Payload for Create JWT Token
    const payload = {
      id: user.id,
      email: user.email,
      username: user.username,
    };
    // Create JWT Token
    const token = jwt.sign(payload, process.env.JWT_SECRET);
    console.log("Token parts:", token.split(".").length); // Respone
    res.status(200).json({
      success: true,
      message: "Login Successfully",
      token: token,
      data: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  register,
  getUser,
  loginUser,
};
