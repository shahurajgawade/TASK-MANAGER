import type { Task } from "./App.tsx";

const API_URL = "http://localhost:5000/tasks";

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const getTasks = async (): Promise<Task[]> => {
  try {
    const res = await fetch(API_URL);
    return handleResponse(res);
  } catch (error) {
    throw new Error(
      error instanceof Error
        ? error.message
        : "Failed to fetch tasks. Make sure the backend is running."
    );
  }
};

export const addTask = async (title: string): Promise<Task> => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    return handleResponse(res);
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to add task"
    );
  }
};

export const toggleTask = async (
  id: string,
  completed: boolean
): Promise<Task> => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    return handleResponse(res);
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to update task"
    );
  }
};

export const deleteTask = async (id: string): Promise<void> => {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await handleResponse(res);
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to delete task"
    );
  }
};