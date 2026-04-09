import TaskModel from "../models/task.js";
class TaskController {
    static getAllTasks(req, res) {
        try {
            const tasks = TaskModel.getAllTasks();
            res.json(tasks);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static createTask(req, res) {
        try {
            const { title } = req.body;
            if (!title) {
                return res.status(400).json({ error: "Task title is required" });
            }
            if (typeof title !== "string") {
                return res.status(400).json({ error: "Task title must be a string" });
            }
            if (title.trim().length === 0) {
                return res.status(400).json({ error: "Task title cannot be empty" });
            }
            if (title.length > 255) {
                return res
                    .status(400)
                    .json({ error: "Task title cannot exceed 255 characters" });
            }
            const newTask = TaskModel.createTask(title);
            return res.status(201).json(newTask);
        }
        catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
    static updateTask(req, res) {
        try {
            const { id } = req.params;
            const { completed } = req.body;
            if (!id) {
                return res.status(400).json({ error: "Task ID is required" });
            }
            if (typeof completed !== "boolean") {
                return res
                    .status(400)
                    .json({ error: "completed must be a boolean value" });
            }
            const updatedTask = TaskModel.updateTask(id, completed);
            return res.json(updatedTask);
        }
        catch (error) {
            const message = error.message;
            if (message === "Task not found") {
                return res.status(404).json({ error: message });
            }
            return res.status(500).json({ error: message });
        }
    }
    static deleteTask(req, res) {
        try {
            const { id } = req.params;
            if (!id) {
                return res.status(400).json({ error: "Task ID is required" });
            }
            const deletedTask = TaskModel.deleteTask(id);
            return res.json({ message: "Task deleted successfully", task: deletedTask });
        }
        catch (error) {
            const message = error.message;
            if (message === "Task not found") {
                return res.status(404).json({ error: message });
            }
            return res.status(500).json({ error: message });
        }
    }
}
export default TaskController;
