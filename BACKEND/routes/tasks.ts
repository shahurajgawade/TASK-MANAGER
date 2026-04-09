import express from "express";
import TaskController from "../controllers/taskController.js";

const router = express.Router();

router.get("/", TaskController.getAllTasks);
router.post("/", TaskController.createTask);
router.patch("/:id", TaskController.updateTask);
router.delete("/:id", TaskController.deleteTask);

export default router;
