import express from "express";
import { getBookInsights } from "../controller/aiController.js";

const router = express.Router()

router.get("/:bookId",getBookInsights)


export default router;