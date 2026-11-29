
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Services;
using TicketSystem.Api.Data;
using Microsoft.AspNetCore.Mvc;

namespace TicketSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketsService;

    public TicketsController(ITicketService ticketsService) =>
        _ticketsService = ticketsService;

    [HttpGet]
    public async Task<List<TicketResponseDto>> Get() =>
        await _ticketsService.GetAllAsync();

 





}