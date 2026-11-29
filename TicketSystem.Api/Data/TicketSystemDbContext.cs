using Microsoft.EntityFrameworkCore;
using TicketSystem.Api.Entities;
namespace TicketSystem.Api.Data;

public class TicketSystemDbContext : DbContext
{
    public DbSet<Ticket> Tickets { get; set; }
 

    public TicketSystemDbContext(DbContextOptions<TicketSystemDbContext> options)
        : base(options)
    {

    }


}