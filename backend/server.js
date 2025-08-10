import express from "express";
import dotenv from "dotenv";
dotenv.config();

import studentRouter from "./routes/student.routes.js";

import { connectToDB } from "./config/db.js";

const app = express();

app.use(express.json());

connectToDB();

app.get("/", (req, res) => {
  res.send("API is working!");
});

app.use("/api/students", studentRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
