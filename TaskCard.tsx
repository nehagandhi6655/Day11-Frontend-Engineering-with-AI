
import type { Task } from "./services/taskService";

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <div className="task-card-content">
        <h3>{task.title}</h3>

        {task.description && (
          <p>{task.description}</p>
        )}

        <p
          className={
            task.completed
              ? "status completed"
              : "status pending"
          }
        >
          Status: {task.completed ? "Completed" : "Pending"}
        </p>
      </div>
    </article>
  );
}

export default TaskCard;
