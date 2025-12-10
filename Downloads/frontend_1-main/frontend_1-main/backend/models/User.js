import mongoose from "mongoose";

const inventoryItemSchema = new mongoose.Schema({
  ingredient_name: { type: String, default: "" },
  quantity: { type: Number, default: 0 },
  unit: { type: String, default: "grams" }
});

const userSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  inventory: { type: [inventoryItemSchema], default: [] },
  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
