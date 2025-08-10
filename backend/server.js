import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { connectToDB } from "./config/db.js";

const app = express();

connectToDB();

app.get("/", (req, res) => {
    res.send("API is working!");
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

