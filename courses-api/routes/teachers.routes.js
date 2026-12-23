import express from "express";
import mongoose from "mongoose";

import { getTeachers, getTeacherById } from "../controllers/teachers.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authMiddleware, getTeachers);
router.get("/:id", authMiddleware, (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid teacher ID" });
  }

  next();
}, getTeacherById);

export default router;
