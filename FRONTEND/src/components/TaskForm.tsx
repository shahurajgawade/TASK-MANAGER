import { useState } from "react";
import { addTask } from "../api.ts";
import type { Task } from "../App.tsx";

interface Props {
  tasks: Task[];
  setTasks: (task: Task) => void;
  onError?: (error: string) => void;
}

function TaskForm({ setTasks, onError }: Props) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setLocalError("Please enter a task title");
      return;
    }

    setLoading(true);
    setLocalError("");

    try {
      const newTask: Task = await addTask(title);
      setTasks(newTask);
      setTitle("");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to add task";
      setLocalError(errorMessage);
      if (onError) {
        onError(errorMessage);
      }
      console.error("Failed to add task", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setLocalError("");
            }}
            onFocus={() => setLocalError("")}
            placeholder="Add a new task..."
            disabled={loading}
            maxLength={255}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add"}
          </button>
        </div>
      </form>
      {localError && <div className="form-error">{localError}</div>}
    </div>
  );
}

export default TaskForm;