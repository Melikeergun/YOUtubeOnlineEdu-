using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.RoleDtos;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Concrete
{
    public class RoleService : IRoleService
    {
        private readonly RoleManager<AppRole> _roleManager;
        private readonly IMapper _mapper;

        public RoleService(RoleManager<AppRole> roleManager, IMapper mapper)
        {
            _roleManager = roleManager;
            _mapper = mapper;
        }

        public async Task<List<ResultRoleDto>> GetAllRolesAsync()
        {
            var roles = await _roleManager.Roles.ToListAsync();
            return _mapper.Map<List<ResultRoleDto>>(roles);
        }

        public async Task<IdentityResult> CreateRoleAsync(CreateRoleDto dto)
        {
            var roleExists = await _roleManager.RoleExistsAsync(dto.Name);
            if (roleExists)
            {
                return IdentityResult.Failed(new IdentityError { Description = "Bu rol zaten mevcut." });
            }

            var appRole = _mapper.Map<AppRole>(dto);
            return await _roleManager.CreateAsync(appRole);
        }

        public async Task<IdentityResult> DeleteRoleAsync(int id)
        {
            var role = await _roleManager.Roles.FirstOrDefaultAsync(x => x.Id == id);
            if (role == null)
            {
                return IdentityResult.Failed(new IdentityError { Description = "Rol bulunamadı." });
            }

            return await _roleManager.DeleteAsync(role);
        }
    }
}
