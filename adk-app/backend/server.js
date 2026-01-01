import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

import healthRoutes from "./src/routes/healthRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import prospectRoutes from "./src/routes/prospectRoutes.js";
import projectRoutes from "./src/routes/projectRoutes.js";
import { notFound, errorHandler } from "./src/middlewares/errorMiddleware.js";

import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

dotenv.config();
connectDB();

const app = express();

// Security Headers
app.use(helmet());

// Logging
app.use(morgan("dev"));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/prospects", prospectRoutes);
app.use("/api/projects", projectRoutes);



app.use(notFound);
app.use(errorHandler);

app.listen(4000, () => console.log("API running on http://localhost:4000"));
