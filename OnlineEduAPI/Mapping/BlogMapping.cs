using AutoMapper;
using OnlineEdu.DTO.Dtos.BlogDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class BlogMapping : Profile
    {
        public BlogMapping()
        {
            CreateMap<CreateBlogDto, Blog>().ReverseMap();
            CreateMap<UpdateBlogDto, Blog>().ReverseMap();
            CreateMap<ResultBlogDto, Blog>().ReverseMap();
        }
    }
}
