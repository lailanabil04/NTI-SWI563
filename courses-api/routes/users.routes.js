import express from "express";

import { getMe, updateUserRole } from "../controllers/users.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import allowRoles from "../middlewares/allowRoles.middleware.js";
import validateUserId from "../middlewares/validateUserId.js";

const router = express.Router();

router.get("/me", authMiddleware, getMe);
router.patch("/:id/role", authMiddleware, allowRoles("admin"), validateUserId, updateUserRole);

export default router;
