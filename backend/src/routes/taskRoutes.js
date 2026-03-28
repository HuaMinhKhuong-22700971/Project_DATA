import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  softDeleteTask
} from "../controllers/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.patch("/:id/delete", protect, softDeleteTask);

export default router;
