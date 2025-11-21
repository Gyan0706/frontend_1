import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.js";
import preferencesRoutes from "./routes/preferences.js";
import inventoryRoutes from "./routes/inventory.js";

dotenv.config();
await connectDB();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:8080", credentials: true }));
app.use(express.json());

// Health check
app.get("/", (req, res) => res.json({ message: "Backend running" }));

app.use("/api/auth", authRoutes);
app.use("/api/preferences", preferencesRoutes);   // keep your existing preferences routes
app.use("/api/inventory", inventoryRoutes);       // keep your existing inventory routes

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
