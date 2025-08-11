import express from "express";
import { createEnrollment, getStudentInCalss, unenrollStudent } from "../controllers/enrollment.controllers.js";

const router = express.Router();


router.post("/create", createEnrollment);
router.get("/class-students/:id", getStudentInCalss);
router.post("/", unenrollStudent);



export default router;