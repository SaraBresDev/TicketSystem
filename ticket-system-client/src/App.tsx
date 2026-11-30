import "./App.css";
import type { Ticket, TicketStatus } from "./types/ticket";
import { useState, useEffect } from "react";
import { getTickets, updateTicketStatus, deleteTicket } from "./api/ticketsApi";
import TicketForm from "./components/TicketForm";
import TicketFilters from "./components/TicketFilters";

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "All">("All");
  const [searchText, setSearchText] = useState<string>("");

  useEffect(() => {
    async function loadTickets() {
      try {
        const result = await getTickets();
        if (!ignore) {
          setTickets(result);
        }
      } catch (err) {
        console.error(err);
        setError("תקלת תקשורת מול ה- API, אנא נסה שוב מאוחר יותר.");
      } finally {
        setIsLoading(false);
      }
    }

    let ignore = false;
    loadTickets();
    return () => {
      ignore = true;
    };
  }, []);

  function handleTicketCreated(ticket: Ticket) {
    setTickets((prev) => [...prev, ticket]);
  }

  async function handleStatusChange(id: number, status: TicketStatus) {
    try {
      const updated = await updateTicketStatus(id, status);
      setTickets((prev) =>
        prev.map((t) => {
          if (t.id === id) {
            return updated;
          }
          return t;
        }),
      );
      setActionError(null);
    } catch (err) {
      console.error(err);
      setActionError("עדכון הסטטוס נכשל. נסו שוב");
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTicket(id);
      setTickets((prev) => prev.filter((t) => t.id !== id));
      setActionError(null);
    } catch (err) {
      console.error(err);
      setActionError("מחיקת הקריאה נכשלה. נסו שוב.");
    }
  }

  const query = searchText.trim().toLowerCase();

  const visibleTickets = tickets.filter((t) => {
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    const matchesSearch = t.title.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  if (isLoading) {
    return <p>טוען קריאות שירות...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  return (
    <>
      <h1>מערכת קריאות שירות</h1>
      <TicketForm onCreated={handleTicketCreated} />
      {actionError && <p>{actionError}</p>}
      <TicketFilters
        status={statusFilter}
        onStatusChange={setStatusFilter}
        search={searchText}
        onSearchChange={setSearchText}
      />
      <ul>
        {visibleTickets.map((ticket) => (
          <li key={ticket.id}>
            <h2>{ticket.title}</h2>
            <p>{ticket.description}</p>
            <p>סטטוס: {ticket.status}</p>
            <p>עדיפות: {ticket.priority}</p>
            <p>
              נפתח בתאריך: {new Date(ticket.openedAt).toLocaleString("he-IL")}
            </p>
            <select
              value={ticket.status}
              onChange={(e) =>
                handleStatusChange(ticket.id, e.target.value as TicketStatus)
              }
            >
              <option value="Open">פתוחה</option>
              <option value="InProgress">בטיפול</option>
              <option value="Closed">סגורה</option>
            </select>
            <button onClick={() => handleDelete(ticket.id)}>מחק</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
