import express from "express";
import Property from "../models/Property.js";
import { verifyToken, authorizeRole } from "../middleware/verifyToken.js";
import { createError } from "../utils/error.js";

const router = express.Router();

// Create :- only landlords can create property listings
router.post(
  "/",
  verifyToken,
  authorizeRole("Landlord"),
  async (req, res, next) => {
    try {
      const newProperty = new Property({
        ...req.body,
        landlord: req.user.id,
      });
      const savedProperty = await newProperty.save();
      res.status(201).json(savedProperty);
    } catch (err) {
      next(err);
    }
  },
);

// Update :- only the landlord who owns the property can update it
router.put(
  "/:id",
  verifyToken,
  authorizeRole("Landlord"),
  async (req, res, next) => {
    try {
      const updates = { ...req.body };
      delete updates.landlord;
      delete updates._id;

      const updatedProperty = await Property.findOneAndUpdate(
        { _id: req.params.id, landlord: req.user.id },
        { $set: updates },
        { new: true, runValidators: true },
      );

      if (!updatedProperty) {
        return next(
          createError(404, "Property not found or you do not own it"),
        );
      }

      res.status(200).json(updatedProperty);
    } catch (err) {
      next(err);
    }
  },
);

// Delete :- only the landlord who owns the property can delete it
router.delete(
  "/:id",
  verifyToken,
  authorizeRole("Landlord"),
  async (req, res, next) => {
    try {
      const deletedProperty = await Property.findOneAndDelete({
        _id: req.params.id,
        landlord: req.user.id,
      });

      if (!deletedProperty) {
        return next(
          createError(404, "Property not found or you do not own it"),
        );
      }

      res.status(200).json("Property has been deleted");
    } catch (err) {
      next(err);
    }
  },
);

// Get one property (public)
router.get("/:id", async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return next(createError(404, "Property not found"));
    }

    res.status(200).json(property);
  } catch (err) {
    next(err);
  }
});

// Get all properties (public)
router.get("/", async (req, res, next) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (err) {
    next(err);
  }
});

export default router;
