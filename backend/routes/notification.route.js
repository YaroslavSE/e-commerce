import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
	getMyNotifications,
	markNotificationAsRead,
} from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/", protectRoute, getMyNotifications);

router.patch("/:id/read", protectRoute, markNotificationAsRead);

export default router;