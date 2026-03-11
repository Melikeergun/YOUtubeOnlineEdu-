using OnlineEdu.Business.Absract;
using OnlineEdu.DataAccess.Abstract;
using OnlineEdu.Entitiy.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Concrete
{
    public class CourseManager : GenericManager<Course>, ICourseService
    {
        private readonly ICourseRepository _courseRepository;

        public CourseManager(IRepository<Course> repository, ICourseRepository courseRepository) : base(repository)
        {
            _courseRepository = courseRepository;
        }

        public void TDontShowOnHome(int id)
        {
            _courseRepository.DontShowOnHome(id);
        }

        public void TShowOnHome(int id)
        {
            _courseRepository.ShowOnHome(id);
        }

        public List<Course> TGetCoursesWithCategories()
        {
            return _courseRepository.GetCoursesWithCategories();
        }

        public List<Course> TGetCoursesByTeacherWithCategories(int teacherId)
        {
            return _courseRepository.GetCoursesByTeacherWithCategories(teacherId);
        }
    }
}
