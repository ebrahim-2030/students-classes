import express from "express";
import { createEnrollment, getStudentEnrollment, getStudentInCalss, unenrollStudent } from "../controllers/enrollment.controllers.js";

const router = express.Router();


router.post("/create", createEnrollment);
router.get("/class-students/:id", getStudentInCalss);
router.post("/", unenrollStudent);
router.get("/student-enrollments/:id", getStudentEnrollment);



export default router;