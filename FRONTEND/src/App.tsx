import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm.tsx";
import TaskList from "./components/TaskList.tsx";
import { getTasks } from "./api.ts";
import "./App.css";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTaskAdded = (newTask: Task) => {
    setTasks([newTask, ...tasks]);
    setSuccessMessage("Task added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>✓ Task Manager</h1>
        <p>Stay organized and productive</p>
      </div>

      {error && <div className="status-message error">{error}</div>}

      {successMessage && (
        <div className="status-message success">{successMessage}</div>
      )}

      <TaskForm tasks={tasks} setTasks={handleTaskAdded} onError={setError} />

      {loading ? (
        <div className="status-message loading">Loading tasks...</div>
      ) : totalCount === 0 ? (
        <div className="empty-state">
          <p>📭 No tasks yet. Create one to get started!</p>
        </div>
      ) : (
        <>
          <div
            style={{
              fontSize: "14px",
              color: "var(--text-light)",
              marginBottom: "16px",
              textAlign: "center",
            }}
          >
            {completedCount} of {totalCount} completed
          </div>
          <TaskList tasks={tasks} setTasks={setTasks} onError={setError} />
        </>
      )}
    </div>
  );
}

export default App;