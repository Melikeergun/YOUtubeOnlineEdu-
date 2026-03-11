using AutoMapper;
using OnlineEdu.DTO.Dtos.AboutDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class AboutMapping : Profile
    {
        public AboutMapping()
        {
            CreateMap<CreateAboutDto, About>().ReverseMap();
            CreateMap<UpdateAboutDto, About>().ReverseMap();
        }
    }
}
