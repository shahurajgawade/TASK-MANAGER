import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import taskRoutes from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({
    message: "Task Manager API is running",
    endpoints: {
      getTasks: "GET /tasks",
      createTask: "POST /tasks",
      updateTask: "PATCH /tasks/:id",
      deleteTask: "DELETE /tasks/:id",
    },
  });
});

app.use("/tasks", taskRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Endpoint not found" });
});

app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
  console.log(`Frontend should be configured to connect to http://localhost:${PORT}`);
});
