
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace TicketSystem.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;

    public TicketsController(ITicketService ticketService) =>
        _ticketService = ticketService;

    [HttpGet]
    public async Task<List<TicketResponseDto>> GetAll() =>
        await _ticketService.GetAllAsync();

    [HttpGet("{id}")]
    public async Task<ActionResult<TicketResponseDto>> GetById(int id)
    {
        var ticket = await _ticketService.GetByIdAsync(id);

        if (ticket == null)
        {
            return NotFound();
        }

        return ticket;
    }

    [HttpPost]
    public async Task<ActionResult<TicketResponseDto>> Create(CreateTicketDto dto)
    {
        var createdTicket = await _ticketService.CreateAsync(dto);

        return CreatedAtAction(nameof(GetById), new { id = createdTicket.Id }, createdTicket);
    }

}