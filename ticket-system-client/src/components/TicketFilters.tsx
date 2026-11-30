import type { TicketStatus } from "../types/ticket";

interface TicketFiltersProps {
  status: TicketStatus | "All";
  onStatusChange: (status: TicketStatus | "All") => void;
  search: string;
  onSearchChange: (search: string) => void;
}

export default function TicketFilters({
  status,
  onStatusChange,
  search,
  onSearchChange,
}: TicketFiltersProps) {
  return (
    <div>
      <label>
        סטטוס:
        <select
          value={status}
          onChange={(e) =>
            onStatusChange(e.target.value as TicketStatus | "All")
          }
        >
          <option value="All">הכול</option>
          <option value="Open">פתוחה</option>
          <option value="InProgress">בטיפול</option>
          <option value="Closed">סגורה</option>
        </select>
      </label>
      <label>
        חיפוש לפי כותרת:
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>
    </div>
  );
}
