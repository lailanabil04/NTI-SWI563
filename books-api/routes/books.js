
import express from "express";

import {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
} from "../controllers/booksController.js";

import validateBook from "../middlewares/validateBook.js";

const router = express.Router();

// GET all books
router.get("/", getBooks);

// GET one book
router.get("/:id", getBookById);

// POST a book (validate before controller)
router.post("/", validateBook, addBook);

// PUT a book (validate before controller)
router.put("/:id", validateBook, updateBook);

// DELETE a book
router.delete("/:id", deleteBook);

export default router;
