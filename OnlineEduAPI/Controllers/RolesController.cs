using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.RoleDtos;
using System.Linq;
using System.Threading.Tasks;

namespace OnlineEduAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RolesController : ControllerBase
    {
        private readonly IRoleService _roleService;

        public RolesController(IRoleService roleService)
        {
            _roleService = roleService;
        }

        [HttpGet]
        public async Task<IActionResult> GetRoles()
        {
            var roles = await _roleService.GetAllRolesAsync();
            return Ok(roles);
        }

        [HttpPost]
        public async Task<IActionResult> CreateRole(CreateRoleDto createRoleDto)
        {
            var result = await _roleService.CreateRoleAsync(createRoleDto);

            if (result.Succeeded)
            {
                return Ok(new
                {
                    message = "Rol başarıyla oluşturuldu."
                });
            }

            return BadRequest(new
            {
                message = "Rol oluşturma işlemi başarısız.",
                errors = result.Errors.Select(x => x.Description).ToList()
            });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRole(int id)
        {
            var result = await _roleService.DeleteRoleAsync(id);

            if (result.Succeeded)
            {
                return Ok(new
                {
                    message = "Rol başarıyla silindi."
                });
            }

            return BadRequest(new
            {
                message = "Rol silinemedi.",
                errors = result.Errors.Select(x => x.Description).ToList()
            });
        }
    }
}
