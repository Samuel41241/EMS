import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "../backend/config/db.js";

const app = express();
const PORT = 8383;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB
connectDB();
// Routes

app.get("/", (req, res) => {
  res.send("Server is Running");
});

app.listen(PORT, (req, res) => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
