/*
1. POST /api/requests – Tenants submit rental requests.
2. GET /api/requests/my-properties – Landlords view pending
   rental requests for their properties.
*/
import express from "express";
import RentalRequest from "../models/RentalRequest.js";
import Property from "../models/Property.js";
import { verifyToken, authorizeRole } from "../middleware/verifyToken.js";
import { createError } from "../utils/error.js";

const router = express.Router();

// Tenant submits a rental request
router.post(
  "/",
  verifyToken,
  authorizeRole("Tenant"),
  async (req, res, next) => {
    try {
      const { propertyId } = req.body;

      if (!propertyId) {
        return next(createError(400, "Please provide a propertyId"));
      }

      const property = await Property.findById(propertyId);

      if (!property) {
        return next(createError(404, "Property not found"));
      }

      if (!property.isAvailable) {
        return next(createError(400, "This property is not available"));
      }

      const newRequest = new RentalRequest({
        property: propertyId,
        tenant: req.user.id,
      });

      const savedRequest = await newRequest.save();

      res.status(201).json({
        message: "Rental request submitted successfully",
        request: savedRequest,
      });
    } catch (error) {
      next(error);
    }
  },
);

// Landlord views pending requests for their properties
router.get(
  "/my-properties",
  verifyToken,
  authorizeRole("Landlord"),
  async (req, res, next) => {
    try {
      const properties = await Property.find({
        landlord: req.user.id,
      });

      const propertyIds = properties.map((property) => property._id);

      const requests = await RentalRequest.find({
        property: { $in: propertyIds },
        status: "Pending",
      })
        .populate("tenant", "name email")
        .populate("property", "title location price");

      res.status(200).json(requests);
    } catch (error) {
      next(error);
    }
  },
);

export default router;
