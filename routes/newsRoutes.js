import express from "express";
import upload from "../config/multer.js";

import {
  createNews,
  getAllNews,
  getStudentNews,
  getTeacherNews,
  updateNews,
  deleteNews
} from "../controllers/newsController.js";

const router = express.Router();

// ADMIN ROUTES
router.post("/", upload.single("image"), createNews);
router.get("/all", getAllNews);
router.put("/:id", upload.single("image"), updateNews);
router.delete("/:id", deleteNews);

// STUDENT ROUTE
router.get("/student", getStudentNews);

// TEACHER ROUTE
router.get("/teacher", getTeacherNews);

export default router;
