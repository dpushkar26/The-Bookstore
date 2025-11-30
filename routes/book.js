import express from "express";
import { createBook } from "../controller/bookController.js";
import upload from "../middleware/upload.js";
import { protectRoute, isAdmin } from "../middleware/auth.js";
import { getAllBooks,getBookById } from "../controller/bookController.js";

const router = express.Router();

router.post(
  "/createBook",
  protectRoute,
  isAdmin,
  upload.single("image"),
  createBook
);

router.get("/getAllBooks", getAllBooks);
router.get("/:id", getBookById);

export default router;