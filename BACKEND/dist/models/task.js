import { v4 as uuidv4 } from "uuid";
let tasks = [];
class TaskModel {
    static getAllTasks() {
        return tasks
            .slice()
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    static getTaskById(id) {
        return tasks.find((task) => task.id === id);
    }
    static createTask(title) {
        if (!title || title.trim() === "") {
            throw new Error("Task title is required");
        }
        const newTask = {
            id: uuidv4(),
            title: title.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        return newTask;
    }
    static updateTask(id, completed) {
        const task = this.getTaskById(id);
        if (!task) {
            throw new Error("Task not found");
        }
        task.completed = completed;
        return task;
    }
    static deleteTask(id) {
        const index = tasks.findIndex((task) => task.id === id);
        if (index === -1) {
            throw new Error("Task not found");
        }
        const [deletedTask] = tasks.splice(index, 1);
        return deletedTask;
    }
    static clearAllTasks() {
        tasks = [];
    }
    static seedTasks() {
        tasks = [
            {
                id: uuidv4(),
                title: "Learn React",
                completed: false,
                createdAt: new Date(Date.now() - 3600000).toISOString(),
            },
            {
                id: uuidv4(),
                title: "Build Task Manager",
                completed: true,
                createdAt: new Date(Date.now() - 7200000).toISOString(),
            },
        ];
    }
}
export default TaskModel;
