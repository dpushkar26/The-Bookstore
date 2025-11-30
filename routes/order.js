import express from "express";
import { getOrderHistory, placeOrder } from "../controller/orderController.js";
import { protectRoute } from "../middleware/auth.js";
import { get } from "mongoose";


const router = express.Router()

router.post("/placeorder",protectRoute,placeOrder)
router.get("/history",protectRoute,getOrderHistory)
export default router;