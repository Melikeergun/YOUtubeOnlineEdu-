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
    public class CourseCategoryManager : GenericManager<CourseCategory>, ICourseCategoryService
    {
        private readonly ICourseCategoryRepository _courseCategoryRepository;

        public CourseCategoryManager(IRepository<CourseCategory> repository, ICourseCategoryRepository courseCategoryRepository) : base(repository)
        {
            _courseCategoryRepository = courseCategoryRepository;
        }

        public void TDontShowOnHome(int id)
        {
            _courseCategoryRepository.DontShowOnHome(id);
        }

        public void TShowOnHome(int id)
        {
            _courseCategoryRepository.ShowOnHome(id);
        }
    }
}
