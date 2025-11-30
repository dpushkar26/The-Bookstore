import Book from "../model/bookModel.js";
// import { v2 as cloudinary } from "cloudinary";
import cloudinary from "../config/cloud.js";

export const createBook = async (req, res) => {
  try {
    const { title, author, price, description, language, stock } = req.body;

    if (!title || !author || !price || !description || !language || !stock) {
      return res.status(400).json({
        message: "All fields are required!!",
      });
    }

    let imageUrl = undefined;
    if (req.file) {
      try {
        const base64 = req.file.buffer.toString("base64");
        const uploadResult = await cloudinary.uploader.upload(
          `data:${req.file.mimetype};base64,${base64}`,
          { folder: "Books" }
        );
        imageUrl = uploadResult.secure_url;
      } catch (error) {
        console.log("Cloudinary upload error:", error);
        return res.status(500).json({ message: "Image could not be uploaded" });
      }
    }
    const newBook = await Book.create({
      title,
      author,
      price,
      description,
      language,
      stock,
      imageUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Book created successfully",
      newBook,
    });
  } catch (error) {
    console.error("Internal server error..", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    return res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    console.error("Internal server error..", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    console.error("Internal server error..", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
