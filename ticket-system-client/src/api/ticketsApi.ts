import type {
  Ticket,
  TicketStatus,
  CreateTicketRequest,
} from "../types/ticket";
const API_URL = "http://localhost:5186/api/tickets";

export async function getTickets(status?: TicketStatus): Promise<Ticket[]> {
  const response = await fetch(API_URL + (status ? `?status=${status}` : ""));
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.json();
  return result;
}

export async function createTicket(
  request: CreateTicketRequest,
): Promise<Ticket> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.json();
  return result;
}

export async function updateTicketStatus(
  id: number,
  status: TicketStatus,
): Promise<Ticket> {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  const result = await response.json();
  return result;
}

export async function deleteTicket(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }
}
