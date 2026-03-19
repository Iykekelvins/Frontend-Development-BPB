using Microsoft.AspNetCore.SignalR;
using CommunicationExamples.Models;

namespace CommunicationExamples.Hubs;

public class ChatHub : Hub
{
    private static readonly Dictionary<string, string> _users = new();

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        if (_users.TryGetValue(Context.ConnectionId, out var username))
        {
            _users.Remove(Context.ConnectionId);
            await Clients.All.SendAsync("UserLeft", username);
        }
        await base.OnDisconnectedAsync(exception);
    }

    public async Task JoinChat(string username)
    {
        _users[Context.ConnectionId] = username;
        await Clients.All.SendAsync("UserJoined", username);
    }

    public async Task SendMessage(string username, string message)
    {
        var msg = new Message { User = username, Content = message };
        await Clients.All.SendAsync("ReceiveMessage", msg);
    }
}