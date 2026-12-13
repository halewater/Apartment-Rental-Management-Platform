import mongoose from "mongoose";

const connectDB = async () => {
  const mongoURI = process.env.DB_URL || "mongodb://127.0.0.1:27017/ARMP";

  await mongoose.connect(mongoURI);
  console.log("MongoDB connected successfully");
};

export default connectDB;
