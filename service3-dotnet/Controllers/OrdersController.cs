
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace LeDinhVanRon.OrdersApi.Controllers
{
    [ApiController]
    [Route("api/orders")]
    public class OrdersController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public OrdersController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpGet]
        public async Task<IActionResult> GetOrders()
        {
            var orders = new List<object>();

            string connectionString =
                _configuration.GetConnectionString("DefaultConnection")
                ?? throw new InvalidOperationException(
                    "Missing DefaultConnection");

            using var connection = new SqlConnection(connectionString);
            await connection.OpenAsync();

            using var command = new SqlCommand(
                "SELECT user_id, product_id, quantity FROM dbo.orders",
                connection
            );

            using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                orders.Add(new
                {
                    user_id = reader.GetInt32(0),
                    product_id = reader.GetInt32(1),
                    quantity = reader.GetInt32(2)
                });
            }

            return Ok(orders);
        }
    }
}
