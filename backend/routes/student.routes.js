import express from "express";
import { createStudent, deleteStudent, getAllStudents } from "../controllers/student.controllers.js";

const router = express.Router();


router.post("/create", createStudent);
router.get("/all-students", getAllStudents);
router.delete("/delete/:studentId", deleteStudent);

export default router;

