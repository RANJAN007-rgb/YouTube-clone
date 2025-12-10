import express from "express";
const router = express.Router();

// test route
router.get("/", (req, res) => {
  res.send("User routes working!");
});

export default router;
