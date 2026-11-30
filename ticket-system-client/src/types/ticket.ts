export type TicketStatus = "Open" | "InProgress" | "Closed";

export type TicketPriority = "Low" | "Medium" | "High";

export type CreateTicketRequest = {
  title: string;
  description: string;
  priority: TicketPriority;
};

export type Ticket = {
  id: number;
  title: string;
  description: string;
  openedAt: string;
  status: TicketStatus;
  priority: TicketPriority;
};
