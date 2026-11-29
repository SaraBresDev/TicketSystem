using Microsoft.EntityFrameworkCore;
using TicketSystem.Api.Data;
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Entities;

namespace TicketSystem.Api.Services;


public class TicketService : ITicketService
{
    private readonly TicketSystemDbContext _context;

    public TicketService(TicketSystemDbContext context)
    {
        _context = context;
    }

    public async Task<List<TicketResponseDto>> GetAllAsync()
    {
        return await _context.Tickets
            .Select(x => ItemToDTO(x))
            .ToListAsync();
    }

    private static TicketResponseDto ItemToDTO(Ticket ticket) =>
       new TicketResponseDto
       {
           Id = ticket.Id,
           Title = ticket.Title,
           Description = ticket.Description,
           OpenedAt = ticket.OpenedAt,
           Status = ticket.Status,
           Priority = ticket.Priority

       };
}