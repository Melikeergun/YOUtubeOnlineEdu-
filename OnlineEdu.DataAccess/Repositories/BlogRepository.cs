using Microsoft.EntityFrameworkCore;
using OnlineEdu.DataAccess.Abstract;
using OnlineEdu.DataAccess.Context;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;
using System.Linq;

namespace OnlineEdu.DataAccess.Repositories
{
    public class BlogRepository : GenericRepository<Blog>, IBlogRepository
    {
        private readonly OnlineEduContext _context;

        public BlogRepository(OnlineEduContext context) : base(context)
        {
            _context = context;
        }

        public List<Blog> GetBlogsWithCategories()
        {
            return _context.Blogs.Include(x => x.BlogCategory).ToList();
        }

        public List<Blog> GetBlogsByWriterId(int writerId)
        {
            return _context.Blogs
                .Where(x => x.WriterId == writerId)
                .OrderByDescending(x => x.BlogDate)
                .ToList();
        }
    }
}
