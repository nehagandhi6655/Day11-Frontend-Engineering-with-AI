
interface TicketFilterProps {
  status: string;
  priority: string;
  onStatusChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
}

function TicketFilter({
  status,
  priority,
  onStatusChange,
  onPriorityChange,
}: TicketFilterProps) {
  return (
    <section className="ticket-filters" aria-label="Ticket filters">
      <div>
        <label htmlFor="status-filter">Filter by status</label>
        <select
          id="status-filter"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority-filter">Filter by priority</label>
        <select
          id="priority-filter"
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
    </section>
  );
}

export default TicketFilter;
