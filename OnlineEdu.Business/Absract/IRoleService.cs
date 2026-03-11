using Microsoft.AspNetCore.Identity;
using OnlineEdu.DTO.Dtos.RoleDtos;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Absract
{
    public interface IRoleService
    {
        Task<List<ResultRoleDto>> GetAllRolesAsync();
        Task<IdentityResult> CreateRoleAsync(CreateRoleDto dto);
        Task<IdentityResult> DeleteRoleAsync(int id);
    }
}
