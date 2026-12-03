
import { useState } from "react";

import TicketList from "./pages/TicketList";
import TicketDetails from "./pages/TicketDetails";

import "./App.css";

function App() {
  const [selectedTicketId, setSelectedTicketId] =
    useState<number | null>(null);

  function handleSelectTicket(id: number) {
    setSelectedTicketId(id);
  }

  function handleBackToTickets() {
    setSelectedTicketId(null);
  }

  return (
    <div className="app">
      {selectedTicketId === null ? (
        <TicketList
          onSelectTicket={handleSelectTicket}
        />
      ) : (
        <TicketDetails
          ticketId={selectedTicketId}
          onBack={handleBackToTickets}
        />
      )}
    </div>
  );
}

export default App;
