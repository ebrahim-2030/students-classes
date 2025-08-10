import express from "express";
import { createClass, deleteClass, getAllClasses } from "../controllers/class.controllesr.js";

const router = express.Router();

router.post("/create", createClass);
router.get("/all-classes", getAllClasses)
router.delete("/delete/:classId", deleteClass);

export default router;


