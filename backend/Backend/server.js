import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import videoRoutes from "./routes/videos.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";

dotenv.config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/videos", videoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("YouTube Clone Backend is Running ✔");
});

// CONNECT MONGO
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✔"))
  .catch((err) => console.log("MongoDB Error ❌", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT} ✔`));
