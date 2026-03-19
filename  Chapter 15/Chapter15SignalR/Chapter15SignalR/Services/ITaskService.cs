using Chapter15SignalR.Models;
using CommunicationExamples.Models;

namespace CommunicationExamples.Services;

public interface ITaskService
{
    List<TaskEntity> GetAllTasks();
    TaskEntity? GetTaskById(int id);
    TaskEntity AddTask(TaskEntity task);
    TaskEntity? UpdateTask(int id, TaskEntity task);
    bool DeleteTask(int id);
}