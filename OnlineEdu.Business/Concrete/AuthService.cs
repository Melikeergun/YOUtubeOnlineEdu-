using Microsoft.AspNetCore.Identity;
using OnlineEdu.Business.Absract;
using OnlineEdu.DTO.Dtos.UserDtos;
using OnlineEdu.Entitiy.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OnlineEdu.Business.Concrete
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly RoleManager<AppRole> _roleManager;

        public AuthService(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager, RoleManager<AppRole> roleManager)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _roleManager = roleManager;
        }

        public async Task<IdentityResult> RegisterAsync(UserRegisterDto dto)
        {
            if (dto.Password != dto.ConfirmPassword)
            {
                return IdentityResult.Failed(new IdentityError
                {
                    Code = "PasswordMismatch",
                    Description = "Şifre ve şifre tekrarı eşleşmiyor."
                });
            }

            var appUser = new AppUser
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                UserName = dto.UserName,
                Email = dto.Email,
                ImageUrl = ""
            };

            var result = await _userManager.CreateAsync(appUser, dto.Password);
            return result;
        }

        public async Task<LoginResponseDto> LoginAsync(UserLoginDto dto)
        {
            var user = await _userManager.FindByEmailAsync(dto.Email);
            if (user == null)
            {
                return new LoginResponseDto
                {
                    IsSuccess = false,
                    Role = null,
                    Message = "Email veya şifre hatalı."
                };
            }

            var result = await _signInManager.CheckPasswordSignInAsync(user, dto.Password, false);
            if (!result.Succeeded)
            {
                return new LoginResponseDto
                {
                    IsSuccess = false,
                    Role = null,
                    Message = "Email veya şifre hatalı."
                };
            }

            if (await _userManager.IsInRoleAsync(user, "Admin"))
            {
                return new LoginResponseDto { IsSuccess = true, Role = "Admin", Message = "Giriş başarılı." };
            }
            if (await _userManager.IsInRoleAsync(user, "Teacher"))
            {
                return new LoginResponseDto { IsSuccess = true, Role = "Teacher", Message = "Giriş başarılı." };
            }
            if (await _userManager.IsInRoleAsync(user, "Student"))
            {
                return new LoginResponseDto { IsSuccess = true, Role = "Student", Message = "Giriş başarılı." };
            }

            return new LoginResponseDto
            {
                IsSuccess = true,
                Role = "User",
                Message = "Giriş başarılı fakat rol ataması bulunamadı."
            };
        }

        public async Task LogoutAsync()
        {
            await _signInManager.SignOutAsync();
        }

        public async Task<IdentityResult> CreateRoleAsync(UserRoleDto dto)
        {
            var role = new AppRole
            {
                Name = dto.RoleName
            };
            return await _roleManager.CreateAsync(role);
        }
    }
}
