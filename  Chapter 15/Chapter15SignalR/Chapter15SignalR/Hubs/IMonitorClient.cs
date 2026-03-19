namespace CommunicationExamples.Hubs;

public interface IMonitorClient
{
    Task ReceiveUpdate(string sensorId, double value);
    Task ReceiveMessage(string message);
    Task GetId(string connectionId);
}