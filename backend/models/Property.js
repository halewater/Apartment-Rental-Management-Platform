import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  location: {
    type: String,
    required: true,
    trim: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  // description: {
  //     type: String,
  //     trim: true
  // },

  landlord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  isAvailable: {
    type: Boolean,
    default: true,
  },
});

propertySchema.index({ location: 1, price: 1 });

const Property = mongoose.model("Property", propertySchema);

export default Property;
