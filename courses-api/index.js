import express from "express";
import mongoose from "mongoose";

import coursesRouter from "./routes/courses.routes.js";
import authRouter from "./routes/auth.routes.js";
import teachersRouter from "./routes/teachers.routes.js";
import usersRouter from "./routes/users.routes.js";

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/nti_courses";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Courses API is running"
  });
});

app.use("/courses", coursesRouter);
app.use("/auth", authRouter);
app.use("/teachers", teachersRouter);
app.use("/users", usersRouter);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

const startServer = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Courses API is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

startServer();
