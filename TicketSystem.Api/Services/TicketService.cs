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

    public async Task<List<TicketResponseDto>> GetAllAsync(TicketStatus? status, TicketPriority? priority)
    {
        var query = _context.Tickets.AsQueryable();

        if (status.HasValue)
        {
            query = query.Where(t => t.Status == status.Value);
        }

        if (priority.HasValue)
        {
            query = query.Where(t => t.Priority == priority.Value);
        }

        return await query.Select(x => ToDto(x)).ToListAsync();
    }

    public async Task<TicketResponseDto?> GetByIdAsync(int id)
    {
        var ticket = await _context.Tickets.FindAsync(id);

        if (ticket == null)
        {
            return null;
        }

        return ToDto(ticket);
    }

    public async Task<TicketResponseDto> CreateAsync(CreateTicketDto dto)
    {
        var ticket = new Ticket
        {
            Title = dto.Title,
            Description = dto.Description,
            OpenedAt = DateTime.UtcNow,
            Status = TicketStatus.Open,
            Priority = dto.Priority
        };

        _context.Tickets.Add(ticket);
        await _context.SaveChangesAsync();

        return ToDto(ticket);
    }
    private static TicketResponseDto ToDto(Ticket ticket) =>
      new TicketResponseDto
      {
          Id = ticket.Id,
          Title = ticket.Title,
          Description = ticket.Description,
          OpenedAt = DateTime.SpecifyKind(ticket.OpenedAt, DateTimeKind.Utc),
          Status = ticket.Status,
          Priority = ticket.Priority

      };

    public async Task<TicketResponseDto?> UpdateStatusAsync(int id, UpdateTicketStatusDto dto)
    {
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return null;
        }

        ticket.Status = dto.Status;
        await _context.SaveChangesAsync();
        return ToDto(ticket);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null)
        {
            return false;
        }

        _context.Tickets.Remove(ticket);
        await _context.SaveChangesAsync();

        return true;
    }


}