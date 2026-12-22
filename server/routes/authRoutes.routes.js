import express from "express";
import Login from "../controllers/auth.controller.js";
import verifyToken from "../middlewares/authMiddleWare.js";
import User from "../models/Users.js";

const router = express.Router();

router.post("/login", Login);

router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.json({
      success: true,
      message: "Welcome to your profile",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        age: user.age,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

export default router;
