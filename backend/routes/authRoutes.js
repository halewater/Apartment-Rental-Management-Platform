import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { createError } from "../utils/error.js";

const router = express.Router();

// Register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    //name, email, password validations
    if (!name || !email || !password) {
      return next(createError(400, "Please provide name, email, and password"));
    }

    // Match the role values used by the User model.
    const normalizedRole = role
      ? role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()
      : "Tenant";
    //checks if the role entered is allowed
    if (!["Tenant", "Landlord"].includes(normalizedRole)) {
      return next(createError(400, "Role must be Tenant or Landlord"));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(
        createError(409, "An account with this email already exists"),
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: normalizedRole,
    });

    await newUser.save();
    res.status(201).json({ message: "User has been created" });
  } catch (err) {
    next(err);
  }
});

// Login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(createError(400, "Please provide email and password"));
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return next(createError(404, "User not found"));
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return next(createError(401, "Wrong password"));
    }

    if (!process.env.JWT_SECRET) {
      return next(createError(500, "JWT_SECRET is not configured"));
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    const userDetails = user.toObject();
    delete userDetails.password;

    res.status(200).json({
      ...userDetails,
      token,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
