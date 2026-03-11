using Microsoft.AspNetCore.Mvc;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.UserDtos;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace OnlineEduAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(users);
        }

        [HttpGet("Teachers")]
        public async Task<IActionResult> GetTeachers()
        {
            var teachers = await _userService.GetTeachersByRoleAsync();
            return Ok(teachers);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound(new { message = "Kullanıcı bulunamadı." });
            }
            return Ok(user);
        }

        [HttpGet("{id}/roles")]
        public async Task<IActionResult> GetAssignRoles(int id)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound(new { message = "Kullanıcı bulunamadı." });
            }

            var roles = await _userService.GetAssignRolesByUserIdAsync(id);
            return Ok(roles);
        }

        [HttpPost("{id}/roles")]
        public async Task<IActionResult> AssignRoles(int id, List<AssignRoleDto> roles)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound(new { message = "Kullanıcı bulunamadı." });
            }

            try
            {
                await _userService.AssignRolesAsync(id, roles);
                return Ok(new { message = "Roller başarıyla güncellendi." });
            }
            catch (System.Exception ex)
            {
                return BadRequest(new { message = "Rol atama işlemi başarısız.", error = ex.Message });
            }
        }
    }
}
