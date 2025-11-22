const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();


// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};

module.exports = generateToken;