import mongoose from "mongoose";

const userPreferencesSchema = new mongoose.Schema(
  {
    user_id: { type: String, required: true, unique: true },
    favourite_foods: { type: [String], default: [] },
    dislikes: { type: [String], default: [] },
    allergies: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("UserPreferences", userPreferencesSchema);
