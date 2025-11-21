import mongoose from "mongoose";

const userInventorySchema = new mongoose.Schema(
  {
    user_id: { type: String, required: true },
    ingredient_name: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, default: "grams" }
  },
  { timestamps: true }
);

userInventorySchema.index(
  { user_id: 1, ingredient_name: 1 },
  { unique: true }
);

export default mongoose.model("UserInventory", userInventorySchema);
