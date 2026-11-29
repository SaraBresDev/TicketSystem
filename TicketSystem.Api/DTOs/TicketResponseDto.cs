using TicketSystem.Api.Entities;
namespace TicketSystem.Api.DTOs;

public class TicketResponseDto
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public required string Description { get; set; }
    public DateTime OpenedAt { get; set; }
    public TicketStatus Status { get; set; }
    public TicketPriority Priority { get; set; }
}