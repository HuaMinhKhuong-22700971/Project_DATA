import express from "express";
import {
  createEmployee,
  getEmployees,
  updateEmployee,
  toggleEmployeeStatus
} from "../controllers/employeeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getEmployees);
router.post("/", protect, createEmployee);
router.put("/:id", protect, updateEmployee);
router.patch("/:id/status", protect, toggleEmployeeStatus);

export default router;
