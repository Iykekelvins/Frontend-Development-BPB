using CommunicationExamples.Hubs;
using Microsoft.AspNetCore.SignalR;

namespace CommunicationExamples.Services;

public class DataBroadcastService : BackgroundService
{
    private readonly IHubContext<MonitorHub, IMonitorClient> _hubContext;
    private readonly Random _random = new();

    public DataBroadcastService(IHubContext<MonitorHub, IMonitorClient> hubContext)
    {
        _hubContext = hubContext;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            var temp = 20 + _random.NextDouble() * 10;
            var humidity = 40 + _random.NextDouble() * 30;
            var pressure = 1000 + _random.NextDouble() * 50;

            await _hubContext.Clients.All.ReceiveUpdate("temperature", temp);
            await _hubContext.Clients.All.ReceiveUpdate("humidity", humidity);
            await _hubContext.Clients.All.ReceiveUpdate("pressure", pressure);

            await Task.Delay(TimeSpan.FromSeconds(5), stoppingToken);
        }
    }
}