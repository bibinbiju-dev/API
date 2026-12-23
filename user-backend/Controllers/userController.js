const users = require("../Models/userModle");
const bCrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Helper: remove password from user data
const safeUser = (user) => ({
  id: user._id,
  username: user.username,
  email: user.email,
  role: user.role,
});

// 1. Register user
exports.registerController = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    const encryptedPassword = await bCrypt.hash(password, 10);

    const newUser = await users.create({
      username,
      email,
      password: encryptedPassword,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: safeUser(newUser),
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

// 2. Login
exports.loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordMatch = await bCrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        userId: existingUser._id,
        role: existingUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: safeUser(existingUser),
        token,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

// 3. GET All Users (ADMIN ONLY)
exports.getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const allUsers = await users.find().select("-password");

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: allUsers,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve users",
    });
  }
};

// 4. GET User By ID
exports.getUserById = async (req, res) => {
  try {
    const user = await users.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (req.user.role !== "admin" && req.user.userId !== user._id.toString()) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve user",
    });
  }
};

// 5. UPDATE User
exports.updateUser = async (req, res) => {
  try {
    const { username, email } = req.body;

    if (!username && !email) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update",
      });
    }

    if (req.user.role !== "admin" && req.user.userId !== req.params.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const updatedUser = await users
      .findByIdAndUpdate(
        req.params.id,
        { username, email },
        { new: true, runValidators: true },
      )
      .select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to update user",
    });
  }
};

// 6. DELETE User
exports.deleteUser = async (req, res) => {
  try {
    if (req.user.role !== "admin" && req.user.userId !== req.params.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const deletedUser = await users.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
  }
};
