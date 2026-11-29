
using TicketSystem.Api.DTOs;
using TicketSystem.Api.Services;
using TicketSystem.Api.Entities;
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
    public async Task<List<TicketResponseDto>> GetAll([FromQuery] TicketStatus? status, [FromQuery] TicketPriority? priority) =>
        await _ticketService.GetAllAsync(status, priority);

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

    [HttpPatch("{id}/status")]
    public async Task<ActionResult<TicketResponseDto>> UpdateStatus(int id, UpdateTicketStatusDto dto)
    {
        var updatedTicket = await _ticketService.UpdateStatusAsync(id, dto);

        if (updatedTicket == null)
        {
            return NotFound();
        }

        return updatedTicket;
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _ticketService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }

}