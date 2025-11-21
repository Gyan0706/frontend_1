import express from "express";
import { signup, login, forgotPassword, resetPassword } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);        // POST /api/auth/signup
router.post("/login", login);          // POST /api/auth/login
router.post("/forgot-password", forgotPassword); // POST /api/auth/forgot-password
router.post("/reset-password", resetPassword);   // POST /api/auth/reset-password

export default router;
