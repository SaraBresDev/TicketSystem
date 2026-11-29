using TicketSystem.Api.DTOs;
using TicketSystem.Api.Entities;
namespace TicketSystem.Api.Services;

public interface ITicketService
{
    Task<List<TicketResponseDto>> GetAllAsync(TicketStatus? status, TicketPriority? priority);

    Task<TicketResponseDto?> GetByIdAsync(int id);

    Task<TicketResponseDto> CreateAsync(CreateTicketDto dto);

    Task<TicketResponseDto?> UpdateStatusAsync(int id, UpdateTicketStatusDto dto);
    Task<bool> DeleteAsync(int id);
}
