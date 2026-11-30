using TicketSystem.Api.Entities;
using System.ComponentModel.DataAnnotations;
namespace TicketSystem.Api.DTOs;


public class UpdateTicketStatusDto
{
    [EnumDataType(typeof(TicketStatus))]
    public TicketStatus Status { get; set; }
}
