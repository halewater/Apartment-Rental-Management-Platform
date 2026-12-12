/*
POST /api/requests – Tenants submit rental requests.
GET /api/requests/my-properties – Landlords view pending 
rental requests for their properties.
*/
import express from "express";
import RentalRequest from "../models/RentalRequest.js";
import Property from "../models/Property.js";
import { verifyToken, authorizeRole } from "../middleware/verifyToken.js";

const router = express.Router();

// Tenant submits a rental request
router.post("/", verifyToken, authorizeRole("tenant"), async (req, res) => {
  try {
    const { propertyId } = req.body;

    // Check whether property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // Create rental request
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
    res.status(500).json({ message: error.message });
  }
});

// Landlord views requests for their properties
router.get(
  "/my-properties",
  verifyToken,
  authorizeRole("landlord"),
  async (req, res) => {
    try {
      // Find properties belonging to this landlord
      const properties = await Property.find({
        landlord: req.user.id,
      });

      const propertyIds = properties.map((property) => property._id);

      // Find pending requests for those properties
      const requests = await RentalRequest.find({
        property: { $in: propertyIds },
        status: "pending",
      })
        .populate("tenant", "name email")
        .populate("property", "title location rent");

      res.status(200).json(requests);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
);

export default router;
