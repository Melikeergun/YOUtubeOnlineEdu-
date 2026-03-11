using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using OnlineEdu.DataAccess.Context;

namespace OnlineEdu.DataAccess
{
    public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<OnlineEduContext>
    {
        public OnlineEduContext CreateDbContext(string[] args)
        {
            var optionsBuilder = new DbContextOptionsBuilder<OnlineEduContext>();
            optionsBuilder.UseSqlServer(
                "Server=.\\SQLEXPRESS; database=OnlineEduDb; integrated security=true; trustServerCertificate=true");

            return new OnlineEduContext(optionsBuilder.Options);
        }
    }
}
