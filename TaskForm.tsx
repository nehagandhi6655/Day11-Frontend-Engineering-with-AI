
interface TaskFormProps {
  newTask: string;
  setNewTask: (value: string) => void;
  addTask: () => void;
}

function TaskForm({
  newTask,
  setNewTask,
  addTask
}: TaskFormProps) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter a new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>
    </div>
  );
}

export default TaskForm;
