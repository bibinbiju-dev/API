const express = require("express");

const userController = require("../Controllers/userController");
const router = express.Router();

// Import authentication middleware
const authMiddleware = require("../Middleware/authMiddleware");

router.post("/register", userController.registerController);

router.post("/login", userController.loginController);

// Protected routes

router.get("/users", authMiddleware, userController.getAllUsers);

router.get("/users/:id", authMiddleware, userController.getUserById);

router.put("/users/:id", authMiddleware, userController.updateUser);

router.delete("/users/:id", authMiddleware, userController.deleteUser);

module.exports = router;
