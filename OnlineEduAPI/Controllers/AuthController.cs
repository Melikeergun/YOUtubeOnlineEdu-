using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.UserDtos;
using OnlineEdu.Entitiy.Entities;
using Microsoft.AspNetCore.Identity;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace OnlineEduAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("Register")]
        public async Task<IActionResult> Register(UserRegisterDto userRegisterDto)
        {
            var result = await _authService.RegisterAsync(userRegisterDto);

            if (result.Succeeded)
            {
                return Ok(new
                {
                    message = "Kullanıcı başarıyla oluşturuldu."
                });
            }

            return BadRequest(new
            {
                message = "Kayıt işlemi başarısız.",
                errors = result.Errors.Select(x => x.Description).ToList()
            });
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login(UserLoginDto userLoginDto)
        {
            var result = await _authService.LoginAsync(userLoginDto);

            if (!result.IsSuccess)
            {
                return BadRequest(result);
            }

            return Ok(result);
        }

        [HttpGet("Me")]
        public async Task<IActionResult> GetMe([FromServices] UserManager<AppUser> userManager)
        {
            if (!User.Identity.IsAuthenticated)
            {
                return Unauthorized(new { message = "Oturum bulunamadı." });
            }

            var user = await userManager.GetUserAsync(User);
            if (user == null) return Unauthorized();

            var roles = await userManager.GetRolesAsync(user);

            return Ok(new
            {
                id = user.Id,
                userName = user.UserName,
                email = user.Email,
                firstName = user.FirstName,
                lastName = user.LastName,
                role = roles.FirstOrDefault() ?? "User"
            });
        }
    }
}
