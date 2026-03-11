using OnlineEdu.Business.Absract;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;

namespace OnlineEdu.Business.Abstract
{
    public interface IBlogService : IGenericService<Blog>
    {
        List<Blog> TGetBlogsWithCategories();
        List<Blog> TGetBlogsByWriterId(int writerId);
    }
}
