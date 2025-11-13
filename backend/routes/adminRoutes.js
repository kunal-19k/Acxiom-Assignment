import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// Get all users
router.get("/users", protect(["admin"]), async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  res.json(users);
});

// Get all vendors
router.get("/vendors", protect(["admin"]), async (req, res) => {
  const vendors = await User.find({ role: "vendor" }).select("-password");
  res.json(vendors);
});

// Add user/vendor
router.post("/add", protect(["admin"]), async (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email || !role)
    return res.status(400).json({ message: "All fields required" });

  const existing = await User.findOne({ email });
  if (existing)
    return res.status(400).json({ message: "Email already exists" });

  const user = await User.create({ name, email, password: "123456", role });
  res.status(201).json(user);
});

// Delete user/vendor
router.delete("/delete/:id", protect(["admin"]), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  await user.remove();
  res.json({ message: "Deleted successfully" });
});

export default router;
