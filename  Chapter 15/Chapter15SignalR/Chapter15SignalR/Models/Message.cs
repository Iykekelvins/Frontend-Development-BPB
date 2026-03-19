namespace CommunicationExamples.Models;

public class Message
{
    public string User { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
}