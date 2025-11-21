import express from "express";
import UserPreferences from "../models/UserPreferences.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const doc = await UserPreferences.findOne({ user_id: req.user.id });
  res.json(doc);
});

router.post("/", auth, async (req, res) => {
  const doc = await UserPreferences.create({
    user_id: req.user.id,
    ...req.body
  });
  res.json(doc);
});

router.put("/", auth, async (req, res) => {
  const doc = await UserPreferences.findOneAndUpdate(
    { user_id: req.user.id },
    req.body,
    { new: true }
  );
  res.json(doc);
});

export default router;
