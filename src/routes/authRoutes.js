import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { authenticate } from "../middleware/auth.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", authenticate, (req, res) => {
  res.status(200).json({ user: req.user });
});
export default router;
