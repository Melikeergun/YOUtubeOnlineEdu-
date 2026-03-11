using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;

namespace OnlineEdu.DataAccess.Abstract
{
    public interface IBlogRepository : IRepository<Blog>
    {
        List<Blog> GetBlogsWithCategories();
        List<Blog> GetBlogsByWriterId(int writerId);
    }
}
