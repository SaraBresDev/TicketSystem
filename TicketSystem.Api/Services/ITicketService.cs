using TicketSystem.Api.DTOs;
namespace TicketSystem.Api.Services;

public interface ITicketService
{
    Task<List<TicketResponseDto>> GetAllAsync();
}