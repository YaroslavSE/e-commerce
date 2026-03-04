import express from "express";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";
import { updateOrderStatus, createOrder, getOrders, getOrderById, getMyOrders } from "../controllers/payment.controller.js";


const router = express.Router();

router.get("/my", protectRoute, getMyOrders);
router.post("/", protectRoute, createOrder);
router.get("/orders", protectRoute, adminRoute, getOrders);
router.get("/orders/:id", protectRoute, adminRoute, getOrderById);
router.patch("/order/:id/status", protectRoute, adminRoute, updateOrderStatus);


export default router;
