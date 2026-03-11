using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace OnlineEdu.DTO.Dtos.UserDtos
{
    public class LoginResponseDto
    {
        public bool IsSuccess { get; set; }
        public string? Role { get; set; }
        public string? Message { get; set; }
    }
}
