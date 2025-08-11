import express from "express";
import { createStudent, deleteStudent, getAllStudents, getSingleStudent, updateStudent } from "../controllers/student.controllers.js";

const router = express.Router();


router.post("/create", createStudent);
router.get("/", getAllStudents);
router.get("/:id", getSingleStudent);
router.delete("/delete/:id", deleteStudent);
router.put("/update/:id", updateStudent);

export default router;

