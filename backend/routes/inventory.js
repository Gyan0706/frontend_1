import express from "express";
import UserInventory from "../models/UserInventory.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const items = await UserInventory.find({ user_id: req.user.id });
  res.json(items);
});

router.post("/", auth, async (req, res) => {
  const userId = req.user.id;
  const { ingredient_name, quantity, unit } = req.body;

  const doc = await UserInventory.findOneAndUpdate(
    { user_id: userId, ingredient_name },
    { quantity, unit, user_id: userId },
    { upsert: true, new: true }
  );

  res.json(doc);
});

router.delete("/:name", auth, async (req, res) => {
  await UserInventory.deleteOne({
    user_id: req.user.id,
    ingredient_name: req.params.name
  });

  res.json({ message: "Deleted" });
});

export default router;
