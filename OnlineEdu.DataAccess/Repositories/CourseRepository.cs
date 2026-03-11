using OnlineEdu.DataAccess.Abstract;
using OnlineEdu.DataAccess.Context;
using OnlineEdu.Entitiy.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;

namespace OnlineEdu.DataAccess.Repositories
{
    public class CourseRepository : GenericRepository<Course>, ICourseRepository
    {
        private readonly OnlineEduContext _context;

        public CourseRepository(OnlineEduContext context) : base(context)
        {
            _context = context;
        }

        public void DontShowOnHome(int id)
        {
            var value = _context.Courses.Find(id);
            if (value != null)
            {
                value.IsShown = false;
                _context.SaveChanges();
            }
        }

        public void ShowOnHome(int id)
        {
            var value = _context.Courses.Find(id);
            if (value != null)
            {
                value.IsShown = true;
                _context.SaveChanges();
            }
        }

        public List<Course> GetCoursesWithCategories()
        {
            return _context.Courses
                .Include(x => x.CourseCategory)
                .ToList();
        }

        public List<Course> GetCoursesByTeacherWithCategories(int teacherId)
        {
            return _context.Courses
                .Include(x => x.CourseCategory)
                .Where(x => x.AppUserId == teacherId)
                .ToList();
        }
    }
}
