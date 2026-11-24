import { Router } from "express";
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menu.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { uploadMedia } from "../middleware/upload.middleware.js";

const router = Router();

router.get("/", getMenuItems);
router.post("/", requireAuth, uploadMedia, createMenuItem);
router.patch("/:id", requireAuth, uploadMedia, updateMenuItem);
router.delete("/:id", requireAuth, deleteMenuItem);
export default router;
