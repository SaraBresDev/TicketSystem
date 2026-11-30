import "./App.css";
import type { Ticket } from "./types/ticket";
import { useState, useEffect } from "react";
import { getTickets } from "./api/ticketsApi";

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  if (isLoading) {
    return <p>טוען קריאות שירות...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  return (
    <>
      <h1>מערכת קריאות שירות</h1>
      <ul>
        {tickets.map((ticket) => (
          <li key={ticket.id}>
            <h2>{ticket.title}</h2>
            <p>{ticket.description}</p>
            <p>סטטוס: {ticket.status}</p>
            <p>עדיפות: {ticket.priority}</p>
            <p>נפתח בתאריך: {new Date(ticket.openedAt).toLocaleString("he-IL")}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
