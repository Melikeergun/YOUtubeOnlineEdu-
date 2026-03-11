using AutoMapper;
using OnlineEdu.DTO.Dtos.TestimonialDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class TestimonialMapping : Profile
    {
        public TestimonialMapping()
        {
            CreateMap<CreateTestimonialDto, Testimonial>().ReverseMap();
            CreateMap<UpdateTestimonialDto, Testimonial>().ReverseMap();
        }
    }
}
