import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getProductReviews, createReview } from "../controllers/review.controller.js";

const router = express.Router();

// Получить отзывы
router.get("/:productId", getProductReviews);

// Создать отзыв
router.post("/:productId", protectRoute, createReview);

export default router;