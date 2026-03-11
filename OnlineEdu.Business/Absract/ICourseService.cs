using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;

namespace OnlineEdu.Business.Absract
{
    public interface ICourseService : IGenericService<Course>
    {
        void TShowOnHome(int id);
        void TDontShowOnHome(int id);
        List<Course> TGetCoursesWithCategories();
        List<Course> TGetCoursesByTeacherWithCategories(int teacherId);
    }
}
