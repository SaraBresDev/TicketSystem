using TicketSystem.Api.DTOs;
namespace TicketSystem.Api.Services;

public interface ITicketService
{
    Task<List<TicketResponseDto>> GetAllAsync();

    Task<TicketResponseDto?> GetByIdAsync(int id);

    Task<TicketResponseDto> CreateAsync(CreateTicketDto dto);

    Task<TicketResponseDto?> UpdateStatusAsync(int id, UpdateTicketStatusDto dto);
    Task<bool> DeleteAsync(int id);
}
