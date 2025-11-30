import express from "express";
import connectDB from "../config/db.js";
import dotenv from "dotenv"
import authRoutes from "../routes/auth.js"
import bookRoutes from "../routes/book.js"
import orderRoutes from "../routes/order.js"
import aiRoutes from "../routes/ai.js"

dotenv.config();
const app = express();
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/books",bookRoutes)
app.use("/api/order", orderRoutes)
app.use("/api/ai", aiRoutes)

connectDB()
const port = 3000;

app.get("/", (req, res) => {
  res.send("<h1>Bookstore is running!!!</h1>");
  
});

app.listen(port, () => {
  console.log(`My app listening on port ${port}`);
});