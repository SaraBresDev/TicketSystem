import { useState } from "react";
import { createTicket } from "../api/ticketsApi";
import type { Ticket, TicketPriority } from "../types/ticket";

interface TicketFormProps {
  onCreated: (ticket: Ticket) => void;
}

export default function TicketForm({ onCreated }: TicketFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("Low");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const created = await createTicket({ title, description, priority });
      onCreated(created);
      setTitle("");
      setDescription("");
      setPriority("Low");
      setError(null);
    } catch (err) {
      console.error(err);
      setError("יצירת הקריאה נכשלה. נסו שוב.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title">כותרת הקריאה:
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <label htmlFor="description">תיאור הקריאה:
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </label>
      <label htmlFor="priority">עדיפות:
        <select value={priority} onChange={(e) => setPriority(e.target.value as TicketPriority)}>
          <option value="Low">נמוכה</option>
          <option value="Medium">בינונית</option>
          <option value="High">גבוהה</option>
        </select>
      </label>
      <button type="submit">צור קריאה</button>
      {error && <p>{error}</p>}
    </form>
  );
}
