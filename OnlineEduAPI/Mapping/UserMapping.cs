using AutoMapper;
using OnlineEdu.DTO.Dtos.UserDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class UserMapping : Profile
    {
        public UserMapping()
        {
            CreateMap<AppUser, ResultUserDto>().ReverseMap();
        }
    }
}
