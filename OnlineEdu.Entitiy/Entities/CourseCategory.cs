using System;
using System.Collections.Generic;
using System.Text;

namespace OnlineEdu.Entitiy.Entities
{
    public class CourseCategory
    {
        public int CourseCategoryId { get; set; }
        public string CategoryName { get; set; }
        public string Icon { get; set; }
        public string Description { get; set; }
        public bool IsShown { get; set; }

        public List<Course> Courses { get; set; }



    }
}
