
export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  category_id: number;
}

export interface CreateTask {
  title: string;
  description: string;
  completed: boolean;
  category_id: number;
}

const API_URL = import.meta.env.VITE_API_BASE_URL;

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(`${API_URL}/tasks`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

export async function createTask(
  task: CreateTask
): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return response.json();
}
