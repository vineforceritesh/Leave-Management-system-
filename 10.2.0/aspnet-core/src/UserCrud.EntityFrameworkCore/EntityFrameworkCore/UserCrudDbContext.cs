using Abp.Zero.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using UserCrud.Authorization.Roles;
using UserCrud.Authorization.Users;
using UserCrud.Leaves;
using UserCrud.MultiTenancy;

namespace UserCrud.EntityFrameworkCore;

public class UserCrudDbContext : AbpZeroDbContext<Tenant, Role, User, UserCrudDbContext>
{
    public UserCrudDbContext(DbContextOptions<UserCrudDbContext> options)
        : base(options)
    {
    }

    public DbSet<Assets.Asset> Assets { get; set; }

    public DbSet<LeaveRequest> LeaveRequests { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<LeaveRequest>(entity =>
        {
            entity.Property(e => e.EmployeeName)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(e => e.LeaveType)
                .IsRequired()
                .HasMaxLength(50);

            entity.Property(e => e.Status)
                .HasDefaultValue("Pending");
        });
    }
}