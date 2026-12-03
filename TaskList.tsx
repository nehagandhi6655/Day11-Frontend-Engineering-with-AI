
import type { Task } from "./services/taskService";

interface TaskListProps {
  tasks: Task[];
}

function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return <p>No tasks available. Create your first task!</p>;
  }

  return (
    <div>
      <h2>Tasks from FastAPI</h2>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong>
            <p>{task.description}</p>
            <small>
              Status: {task.completed ? "Completed" : "Pending"}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
