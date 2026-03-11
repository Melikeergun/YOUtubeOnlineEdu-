using OnlineEdu.DataAccess.Abstract;
using OnlineEdu.DataAccess.Context;
using OnlineEdu.Entitiy.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OnlineEdu.DataAccess.Repositories
{
    public class CourseCategoryRepository : GenericRepository<CourseCategory>, ICourseCategoryRepository
    {
        private readonly OnlineEduContext _context;

        public CourseCategoryRepository(OnlineEduContext context) : base(context)
        {
            _context = context;
        }

        public void DontShowOnHome(int id)
        {
            var value = _context.CourseCategories.Find(id);
            if (value != null)
            {
                value.IsShown = false;
                _context.SaveChanges();
            }
        }

        public void ShowOnHome(int id)
        {
            var value = _context.CourseCategories.Find(id);
            if (value != null)
            {
                value.IsShown = true;
                _context.SaveChanges();
            }
        }
    }
}
