import express from "express";
import Property from "../models/Property";

const router = express.Router();

//Create
router.post("/", async (req, res, next) => {
  const newProperty = new Property(req.body);
  try {
    const savedProperty = await newProperty.save();
    res.status(200).json(savedProperty);
  } catch (err) {
    //res.status(500).json(err);
    next(err);
  }
});

//Update
router.put("/:id", async (req, res, next) => {
  try {
    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      { new: true },
    );
    res.status(200).json(updatedProperty);
  } catch (err) {
    // res.status(500).json(err);
    next(err);
  }
});

//Delete
router.delete("/:id", async (req, res, next) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.status(200).json("Property has been deleted");
  } catch (err) {
    //res.status(500).json(err);
    next(err);
  }
});

//Get
router.get("/:id", async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    res.status(200).json(property);
  } catch (err) {
    //res.status(500).json(err);
    next(err);
  }
});

//Get All
router.get("/", async (req, res, next) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (err) {
    //res.status(500).json(err);
    next(err);
  }
});

export default router;
