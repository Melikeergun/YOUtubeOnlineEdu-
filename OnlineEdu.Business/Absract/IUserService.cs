using Microsoft.AspNetCore.Identity;
using OnlineEdu.DTO.Dtos.UserDtos;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Absract
{
    public interface IUserService
    {
        Task<List<ResultUserDto>> GetAllUsersAsync();
        Task<List<ResultUserDto>> GetTeachersByRoleAsync();
        Task<AppUser?> GetUserByIdAsync(int id);
        Task<List<AssignRoleDto>> GetAssignRolesByUserIdAsync(int id);
        Task AssignRolesAsync(int userId, List<AssignRoleDto> roles);
    }
}
