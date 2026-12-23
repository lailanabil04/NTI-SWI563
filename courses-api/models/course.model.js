import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true
    },
    hours: {
      type: Number,
      required: [true, "Course hours are required"],
      min: [1, "Course hours must be at least 1"]
    },
    level: {
      type: String,
      required: [true, "Course level is required"],
      enum: {
        values: ["Beginner", "Intermediate", "Advanced"],
        message: "Level must be Beginner, Intermediate, or Advanced"
      }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Course = mongoose.model("Course", courseSchema);

export default Course;
