using AutoMapper;
using OnlineEdu.DTO.Dtos.RoleDtos;
using OnlineEdu.Entitiy.Entities;

namespace OnlineEduAPI.Mapping
{
    public class RoleMapping : Profile
    {
        public RoleMapping()
        {
            CreateMap<AppRole, ResultRoleDto>().ReverseMap();
            CreateMap<CreateRoleDto, AppRole>().ReverseMap();
            CreateMap<UpdateRoleDto, AppRole>().ReverseMap();
        }
    }
}
