using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Site.Models;

namespace Site.Controllers;

public class HomeController : Controller
{
    [HttpGet("/", Name = "home")]
    public IActionResult Index()
    {
        return View();
    }

    [HttpGet("/privacy-policy", Name = "privacy-policy")]
    public IActionResult Privacy()
    {
        return View();
    }

    [HttpGet("/error/{id:int?}", Name = "error")]
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error(int? id = null)
    {
        var statusCode = id ?? HttpContext.Response.StatusCode;
        if (statusCode < 400)
        {
            statusCode = 500;
        }

        var (title, message) = statusCode switch
        {
            400 => ("Некорректный запрос", "Запрос содержит ошибку и не может быть обработан."),
            401 => ("Требуется авторизация", "Для доступа к этой странице необходимо войти в систему."),
            403 => ("Доступ запрещён", "У вас нет прав для просмотра этой страницы."),
            404 => ("Страница не найдена", "Возможно, ссылка устарела или страница была перемещена."),
            _ => ("Внутренняя ошибка сервера", "Произошла непредвиденная ошибка. Попробуйте позже.")
        };

        HttpContext.Response.StatusCode = statusCode;

        return View("~/Views/Error.cshtml", new ErrorViewModel
        {
            RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier,
            StatusCode = statusCode,
            Title = title,
            Message = message
        });
    }
}
