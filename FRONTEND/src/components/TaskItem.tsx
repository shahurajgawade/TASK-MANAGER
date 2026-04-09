import { useState } from "react";
import { toggleTask, deleteTask } from "../api.ts";
import type { Task } from "../App.tsx";

interface Props {
  task: Task;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onError?: (error: string) => void;
}

function TaskItem({ task, tasks, setTasks, onError }: Props) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      const updated = await toggleTask(task.id, task.completed);
      setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update task";
      if (onError) {
        onError(errorMessage);
      }
      console.error("Failed to toggle task", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    setLoading(true);
    try {
      await deleteTask(task.id);
      setTasks(tasks.filter((t) => t.id !== task.id));
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to delete task";
      if (onError) {
        onError(errorMessage);
      }
      console.error("Failed to delete task", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <li className="task-item">
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={loading}
        title={task.completed ? "Mark as incomplete" : "Mark as complete"}
      />
      <div
        className={`task-content ${task.completed ? "completed" : ""}`}
        onClick={handleToggle}
        style={{ cursor: loading ? "not-allowed" : "pointer" }}
      >
        <div>{task.title}</div>
        <div className="task-meta">{formatDate(task.createdAt)}</div>
      </div>
      <button
        className="task-delete-btn"
        onClick={handleDelete}
        disabled={loading}
        title="Delete task"
      >
        Delete
      </button>
    </li>
  );
}

export default TaskItem;