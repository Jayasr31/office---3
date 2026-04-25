using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors();

app.MapGet("/api/status", () => new[]
{
    new { name = "Admin Panel", status = "Operational", uptime = 100.0, startDate = "90 days ago", currentDate = "Today" },
    new { name = "One-time payment", status = "Operational", uptime = 100.0, startDate = "90 days ago", currentDate = "Today" },
    new { name = "Customer registration", status = "Operational", uptime = 100.0, startDate = "90 days ago", currentDate = "Today" },
    new { name = "Customer portal", status = "Operational", uptime = 100.0, startDate = "90 days ago", currentDate = "Today" }
});

app.MapGet("/api/incidents", () => new[]
{
    new {
        date = "Apr 22, 2026",
        incidents = new[] { new { text = "No incidents reported today." } }
    },
    new {
        date = "Apr 21, 2026",
        incidents = new[] { new { text = "No incidents reported." } }
    },
    new {
        date = "Apr 20, 2026",
        incidents = new[] { new { text = "No incidents reported." } }
    },
    new {
        date = "Apr 19, 2026",
        incidents = new[] { new { text = "No incidents reported." } }
    },
    new {
        date = "Apr 18, 2026",
        incidents = new[] { new { text = "No incidents reported." } }
    },
    new {
        date = "Apr 17, 2026",
        incidents = new[]
        {
            new
            {
                title = "Problems with inbound customer service calls with Swedish support line",
                status = "Resolved",
                statusMessage = "This incident has been resolved.",
                time = "Apr 17, 14:07 EEST",
                description = "Our customer service provider is facing problems with inbound customer service calls with Swedish support line."
            }
        }
    }
});

app.Run();
