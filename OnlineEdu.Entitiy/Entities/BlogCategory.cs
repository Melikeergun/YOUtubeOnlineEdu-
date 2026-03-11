using System;
using System.Collections.Generic;
using System.Text;

namespace OnlineEdu.Entitiy.Entities
{
    public class BlogCategory
    {
        public int BlogCategoryId { get; set; }
        public string Name { get; set; }
        public List<Blog> Blogs { get; set; }
    }
}
