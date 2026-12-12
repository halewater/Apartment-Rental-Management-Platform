import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import authRoute from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes";
import requestRoutes from "./routes/requestRoutes.js";

const app = express();

mongoose
  .connect("mongodb://127.0.0.1:27017/process.env.DB_URL")
  .then(() => {
    console.log("MongoDB Connection successful");
  })
  .catch(() => {
    console.log("MongoDB connection failed");
  });

app.use(express.json());
app.use("/api/auth", authRoute);

app.use("/api/properties", propertyRoutes);

app.use("/api/requests", requestRoutes);

app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Something went wrong!";
  return res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    message: errorMessage,
    stack: err.stack,
  });
});

// app.use("/api/requests/my-properties", (req, res) => {
//   res.send("You got 5 notes");
// });

app.listen(8000, () => {
  console.log("Server started on PORT: 8000");
});
