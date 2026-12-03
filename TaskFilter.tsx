
export type TaskFilterValue =
  | "all"
  | "pending"
  | "completed";

interface TaskFilterProps {
  filter: TaskFilterValue;
  onFilterChange: (value: TaskFilterValue) => void;
}

const filters: TaskFilterValue[] = [
  "all",
  "pending",
  "completed",
];

function TaskFilter({
  filter,
  onFilterChange,
}: TaskFilterProps) {
  return (
    <div
      className="task-filters"
      role="group"
      aria-label="Filter tasks by status"
    >
      {filters.map((item) => (
        <button
          key={item}
          type="button"
          className={filter === item ? "active" : ""}
          aria-pressed={filter === item}
          onClick={() => onFilterChange(item)}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
