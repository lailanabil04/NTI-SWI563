import express from "express";

import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} from "../controllers/courses.controller.js";
import validateId from "../middlewares/validateId.js";

const router = express.Router();

router.get("/", getAllCourses);
router.get("/:id", validateId, getCourseById);
router.post("/", createCourse);
router.put("/:id", validateId, updateCourse);
router.delete("/:id", validateId, deleteCourse);

export default router;
