import express from "express";
import {
  getPortfolioItems,
  getPortfolioItemById,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from "../controllers/portfolioController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router
  .route("/")
  .get(getPortfolioItems)
  .post(protect, admin, createPortfolioItem);
router
  .route("/:id")
  .get(getPortfolioItemById)
  .put(protect, admin, updatePortfolioItem)
  .delete(protect, admin, deletePortfolioItem);

export default router;
