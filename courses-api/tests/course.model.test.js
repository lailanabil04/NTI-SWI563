import test from "node:test";
import assert from "node:assert/strict";

import Course from "../models/course.model.js";

test("accepts a valid course document", () => {
  const course = new Course({
    title: "Node.js Fundamentals",
    hours: 12,
    level: "Beginner"
  });

  const validationError = course.validateSync();
  assert.equal(validationError, undefined);
});

test("rejects invalid hours and level", () => {
  const course = new Course({
    title: "Bad Course",
    hours: 0,
    level: "Invalid"
  });

  const validationError = course.validateSync();

  assert.ok(validationError);
  assert.ok(validationError.errors.hours);
  assert.ok(validationError.errors.level);
});
