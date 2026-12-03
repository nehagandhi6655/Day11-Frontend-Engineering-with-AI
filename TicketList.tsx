
import { useEffect, useState } from "react";

import {
  getTickets,
  createTicket,
} from "../services/ticketService";

import type {
  Ticket,
  CreateTicket,
} from "../services/ticketService";

import TicketCard from "../components/TicketCard";
import TicketFilter from "../components/TicketFilter";
import TicketForm from "../components/TicketForm";

interface TicketListProps {
  onSelectTicket: (id: number) => void;
}

function TicketList({ onSelectTicket }: TicketListProps) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTickets() {
    try {
      setError("");
      const data = await getTickets();
      setTickets(data.items);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load tickets."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadTickets();
  }, []);

  async function handleCreateTicket(ticket: CreateTicket) {
    await createTicket(ticket);
    await loadTickets();
  }

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      status === "all" || ticket.status === status;

    const matchesPriority =
      priority === "all" || ticket.priority === priority;

    return matchesStatus && matchesPriority;
  });

  return (
    <main className="ticket-page">
      <header>
        <h1>Support Ticket Management</h1>
        <p>Manage employee support requests.</p>
      </header>

      <TicketForm onCreate={handleCreateTicket} />

      <section aria-labelledby="ticket-list-heading">
        <h2 id="ticket-list-heading">All Tickets</h2>

        <TicketFilter
          status={status}
          priority={priority}
          onStatusChange={setStatus}
          onPriorityChange={setPriority}
        />

        {loading && <p>Loading tickets...</p>}

        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}

        {!loading && !error && filteredTickets.length === 0 && (
          <p>No tickets found.</p>
        )}

        <div className="ticket-list">
          {filteredTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onSelect={onSelectTicket}
            />
          ))}
        </div>

        <p>
          Total Tickets: {filteredTickets.length}
        </p>
      </section>
    </main>
  );
}

export default TicketList;
