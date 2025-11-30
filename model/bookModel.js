import mongoose from "mongoose";

const bookScheema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
});

const Book = new mongoose.model("Book", bookScheema);
export default Book;
