namespace Site.Models;

public class ErrorViewModel
{
    public string? RequestId { get; set; }
    public int StatusCode { get; set; }
    public string Title { get; set; } = "Ошибка";
    public string Message { get; set; } = "Произошла ошибка при обработке запроса.";

    public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
}
