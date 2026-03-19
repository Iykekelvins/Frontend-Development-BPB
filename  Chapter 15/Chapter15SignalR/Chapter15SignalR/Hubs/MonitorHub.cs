using Microsoft.AspNetCore.SignalR;

namespace CommunicationExamples.Hubs;

public class MonitorHub : Hub<IMonitorClient>
{
    public override async Task OnConnectedAsync()
    {
        await Clients.Caller.GetId(Context.ConnectionId);
        await base.OnConnectedAsync();
    }

    public async Task SendReading(string sensorId, double value)
    {
        await Clients.All.ReceiveUpdate(sensorId, value);
    }

    public async Task SendMessage(string message)
    {
        await Clients.All.ReceiveMessage(message);
    }

    public async Task AddClientToGroup(string groupName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
        await Clients.Group(groupName).ReceiveMessage($"Welcome to {groupName}!");
    }

    public async Task SendToGroup(string groupName, string message)
    {
        await Clients.Group(groupName).ReceiveMessage(message);
    }
}