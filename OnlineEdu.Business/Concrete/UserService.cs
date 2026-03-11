using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.UserDtos;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Concrete
{
    public class UserService : IUserService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly RoleManager<AppRole> _roleManager;
        private readonly IMapper _mapper;

        public UserService(UserManager<AppUser> userManager, RoleManager<AppRole> roleManager, IMapper mapper)
        {
            _userManager = userManager;
            _roleManager = roleManager;
            _mapper = mapper;
        }

        public async Task<List<ResultUserDto>> GetAllUsersAsync()
        {
            var users = await _userManager.Users.ToListAsync();
            return _mapper.Map<List<ResultUserDto>>(users);
        }

        public async Task<List<ResultUserDto>> GetTeachersByRoleAsync()
        {
            var teacherUsers = await _userManager.GetUsersInRoleAsync("Teacher");
            return _mapper.Map<List<ResultUserDto>>(teacherUsers.ToList());
        }

        public async Task<AppUser?> GetUserByIdAsync(int id)
        {
            return await _userManager.Users.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<AssignRoleDto>> GetAssignRolesByUserIdAsync(int id)
        {
            var user = await _userManager.Users.FirstOrDefaultAsync(x => x.Id == id);
            if (user == null) return new List<AssignRoleDto>();

            var roles = await _roleManager.Roles.ToListAsync();
            var userRoles = await _userManager.GetRolesAsync(user);

            var assignRoleDtos = new List<AssignRoleDto>();
            foreach (var role in roles)
            {
                assignRoleDtos.Add(new AssignRoleDto
                {
                    RoleId = role.Id,
                    RoleName = role.Name,
                    RoleExist = userRoles.Contains(role.Name)
                });
            }

            return assignRoleDtos;
        }

        public async Task AssignRolesAsync(int userId, List<AssignRoleDto> roles)
        {
            var user = await _userManager.Users.FirstOrDefaultAsync(x => x.Id == userId);
            if (user == null) return;

            foreach (var role in roles)
            {
                if (role.RoleExist)
                {
                    if (!await _userManager.IsInRoleAsync(user, role.RoleName))
                    {
                        await _userManager.AddToRoleAsync(user, role.RoleName);
                    }
                }
                else
                {
                    if (await _userManager.IsInRoleAsync(user, role.RoleName))
                    {
                        await _userManager.RemoveFromRoleAsync(user, role.RoleName);
                    }
                }
            }
        }
    }
}
