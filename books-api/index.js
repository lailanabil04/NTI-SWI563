import express from "express";

import booksRouter from "./routes/books.js";
import logger from "./middlewares/logger.js";

const app = express();

app.use(express.json());

// Apply logger to EVERY request
app.use(logger);

// Connect books routes
app.use("/books", booksRouter);

// Start server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
