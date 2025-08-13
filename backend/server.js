import express from "express";
import dotenv from "dotenv";
dotenv.config();

import studentRouter from "./routes/student.routes.js";
import classRouter from "./routes/class.routes.js";
import enrollmentRouter from "./routes/enrollment.routes.js";
import { connectToDB } from "./config/db.js";

// creat express instance
const app = express();

// json parser middleware
app.use(express.json());

// connect to DB
connectToDB();

// test route
app.get("/", (req, res) => {
  res.send("API is working!");
});

// student routes middleware
app.use("/api/students", studentRouter);

// classe routes middlware
app.use("/api/classes", classRouter);

// enrollments routes middleware
app.use("/api/enrollments", enrollmentRouter);

const PORT = process.env.PORT || 3000;

// run the server on port 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
