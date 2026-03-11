using AutoMapper;
using OnlineEdu.DTO.Dtos.CourseDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class CourseMapping : Profile
    {
        public CourseMapping()
        {
            CreateMap<CreateCourseDto, Course>().ReverseMap();
            CreateMap<UpdateCourseDto, Course>().ReverseMap();
            CreateMap<Course, ResultCourseDto>()
                .ForMember(dest => dest.CategoryName,
                    opt => opt.MapFrom(src => src.CourseCategory != null ? src.CourseCategory.CategoryName : null))
                .ReverseMap();
        }
    }
}
