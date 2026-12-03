
import type { Ticket } from "../services/ticketService";

interface TicketCardProps {
  ticket: Ticket;
  onSelect: (id: number) => void;
}

function TicketCard({ ticket, onSelect }: TicketCardProps) {
  return (
    <article className="ticket-card">
      <div className="ticket-card-header">
        <h3>{ticket.title}</h3>
        <span className={`ticket-status ${ticket.status}`}>
          {ticket.status.replace("_", " ")}
        </span>
      </div>

      <p>{ticket.description || "No description provided."}</p>

      <div className="ticket-card-footer">
        <span>
          Priority: <strong>{ticket.priority}</strong>
        </span>

        <span>Ticket #{ticket.id}</span>

        <button
          type="button"
          onClick={() => onSelect(ticket.id)}
          aria-label={`View details for ${ticket.title}`}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default TicketCard;
