import express from "express";
import {
  createProspect,
  getProspects,
  updateProspectStatus,
} from "../controllers/prospectController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/").post(createProspect).get(protect, admin, getProspects);
router.route("/:id").put(protect, admin, updateProspectStatus);

export default router;
