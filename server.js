import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import studentRoutes from "./routes/students.js";  
import enrollmentRoutes from "./routes/enrollments.js";

dotenv.config();
const app = express();
 
app.use(cors()); //middleware
app.use(express.json());

//  static frontend files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));  

 
app.use("/api/students", studentRoutes);
app.use("/api/enrollments", enrollmentRoutes);

// mongoDb and start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err)); 
