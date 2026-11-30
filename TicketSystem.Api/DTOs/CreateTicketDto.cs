using TicketSystem.Api.Entities;
using System.ComponentModel.DataAnnotations;

namespace TicketSystem.Api.DTOs;


public class CreateTicketDto
{
    [Required]
    public required string Title { get; set; }
    [Required]
    public required string Description { get; set; }
    [EnumDataType(typeof(TicketPriority))]
    public TicketPriority Priority { get; set; }
}


