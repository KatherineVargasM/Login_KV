using Microsoft.AspNetCore.Mvc;
using Login_backend.Data;
using Login_backend.Models;
using System.Linq;

namespace Login_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosApiController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsuariosApiController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] Usuario request)
        {
            var usuario = _context.Usuarios
                .FirstOrDefault(u => u.Email == request.Email && u.Password == request.Password);

            if (usuario == null)
            {
                return Unauthorized(new { message = "Credenciales incorrectas" });
            }

            return Ok(new { message = "Login exitoso", userId = usuario.Id });
        }
    }
}