using Microsoft.AspNetCore.Identity;
using OnlineEdu.DTO.Dtos.UserDtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Absract
{
    public interface IAuthService
    {
        Task<IdentityResult> RegisterAsync(UserRegisterDto dto);
        Task<LoginResponseDto> LoginAsync(UserLoginDto dto);
        Task LogoutAsync();
        Task<IdentityResult> CreateRoleAsync(UserRoleDto dto);
    }
}
