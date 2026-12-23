import test from "node:test";
import assert from "node:assert/strict";

import { getRoleUpdateError } from "../services/roleRules.service.js";

test("returns 400 when role is unknown", () => {
  const result = getRoleUpdateError({
    requesterId: "507f1f77bcf86cd799439011",
    targetUserId: "507f191e810c19729de860ea",
    nextRole: "super-admin"
  });

  assert.deepEqual(result, {
    status: 400,
    message: "Unknown role"
  });
});

test("returns 400 when admin tries changing own role", () => {
  const userId = "507f1f77bcf86cd799439011";

  const result = getRoleUpdateError({
    requesterId: userId,
    targetUserId: userId,
    nextRole: "teacher"
  });

  assert.deepEqual(result, {
    status: 400,
    message: "Admin cannot change their own role"
  });
});

test("returns null for valid role update request", () => {
  const result = getRoleUpdateError({
    requesterId: "507f1f77bcf86cd799439011",
    targetUserId: "507f191e810c19729de860ea",
    nextRole: "teacher"
  });

  assert.equal(result, null);
});
