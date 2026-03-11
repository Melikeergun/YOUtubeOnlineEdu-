using System;
using System.Collections.Generic;
using System.Text;

namespace OnlineEdu.Entitiy.Entities
{
    public class Blog
    {
        public int BlogID { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public string ImageUrl { get; set; }
        public DateTime BlogDate { get; set; }
        public int BlogCategoryId { get; set; }
        public BlogCategory BlogCategory { get; set; }

        // Writer relation (nullable - preserves existing rows)
        public int? WriterId { get; set; }
        public AppUser? Writer { get; set; }
    }
}
