import express from "express";
import dotenv from "dotenv";
dotenv.config();

import studentRouter from "./routes/student.routes.js";
import classRouter from "./routes/class.routes.js";
import enrollmentRouter from "./routes/enrollment.routes.js";

import { connectToDB } from "./config/db.js";

const app = express();

app.use(express.json());

connectToDB();

app.get("/", (req, res) => {
  res.send("API is working!");
});

app.use("/api/students", studentRouter);
app.use("/api/classes", classRouter);
app.use("/api/enrollments", enrollmentRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
