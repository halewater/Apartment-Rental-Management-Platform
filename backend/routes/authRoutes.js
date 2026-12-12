import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import { createError } from "../utils/error";
import jwt from "jsonwebtoken";
const router = express.Router();

router.get("/login", async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    //if there is no user
    if (!user) return next(createError(404, "User not found!"));
    //compare entered password with hash
    const isPasswordCorrect = await bcrypt.compare(
      req.body.password,
      user.password,
    );
    //if password is incorrect
    if (!isPasswordCorrect)
      return next(createError(404, "Wong password or username!"));

    //JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    //we don't want out password to be sent to the react app
    const { password, otherdetails } = user;
    res.status(200).json({ ...otherdetails }, token);
  } catch (err) {
    next(err);
  }
});

router.get("/register", async (req, res, next) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 12);
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      role: req.body.role,
    });
    await newUser.save();
    res.status(200).json("user has been created");
  } catch (err) {
    next(err);
  }
});

export default router;
