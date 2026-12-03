
import { useState, type FormEvent } from "react";
interface TicketFormProps {
  onCreate: (ticket: CreateTicket) => Promise<void>;
}

function TicketForm({ onCreate }: TicketFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<CreateTicket["priority"]>("medium");
  const [status, setStatus] = useState<CreateTicket["status"]>("open");
  const [userId, setUserId] = useState("1");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

async function handleSubmit(e: FormEvent<HTMLFormElement>) {    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a ticket title.");
      return;
    }

    if (title.trim().length > 200) {
      setError("Title cannot exceed 200 characters.");
      return;
    }

    if (description.length > 1000) {
      setError("Description cannot exceed 1000 characters.");
      return;
    }

    const parsedUserId = Number(userId);

    if (!Number.isInteger(parsedUserId) || parsedUserId <= 0) {
      setError("Please enter a valid positive User ID.");
      return;
    }

    setLoading(true);

    try {
      await onCreate({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        user_id: parsedUserId,
      });

      setTitle("");
      setDescription("");
      setPriority("medium");
      setStatus("open");
      setUserId("1");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create ticket."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <h2>Create Support Ticket</h2>

      <label htmlFor="ticket-title">Ticket Title</label>
      <input
        id="ticket-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={200}
        required
        placeholder="Enter ticket title"
      />

      <label htmlFor="ticket-description">Description</label>
      <textarea
        id="ticket-description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={1000}
        placeholder="Describe your issue"
      />

      <label htmlFor="ticket-priority">Priority</label>
      <select
        id="ticket-priority"
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as CreateTicket["priority"])
        }
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <label htmlFor="ticket-status">Status</label>
      <select
        id="ticket-status"
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as CreateTicket["status"])
        }
      >
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>

      <label htmlFor="ticket-user">User ID</label>
      <input
        id="ticket-user"
        type="number"
        min="1"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        required
      />

      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Ticket"}
      </button>
    </form>
  );
}

export default TicketForm;
