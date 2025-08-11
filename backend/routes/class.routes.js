import express from "express";
import { createClass, deleteClass, getAllClasses, getSingleClass, updateClass } from "../controllers/class.controllesr.js";

const router = express.Router();

router.post("/create", createClass);
router.get("/", getAllClasses)
router.get("/:id", getSingleClass);
router.delete("/delete/:id", deleteClass);
router.put("/update/:id", updateClass);

export default router;


