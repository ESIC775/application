import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
} from "../controllers/projectController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, admin, createProject).get(protect, getProjects);
router
  .route("/:id")
  .get(protect, getProjectById)
  .put(protect, admin, updateProject);

export default router;
