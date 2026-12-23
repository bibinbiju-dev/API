const { body, validationResult } = require("express-validator");

// Registration validation
const registerValidation = [
  body("username").trim().notEmpty().withMessage("Username is required"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
];

// Login validation
const loginValidation = [
  body("email").isEmail().withMessage("Enter a valid email").normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),
];

// Check validation
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => error.msg),
    });
  }

  next();
};

module.exports = {
  registerValidation,
  loginValidation,
  validate,
};
