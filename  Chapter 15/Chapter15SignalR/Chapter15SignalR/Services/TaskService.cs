using Chapter15SignalR.Models;
using CommunicationExamples.Models;
using System.Xml.Linq;

namespace CommunicationExamples.Services;

public class TaskService : ITaskService
{
    private readonly List<TaskEntity> _tasks = new();
    private int _nextId = 1;

    public TaskService()
    {
        _tasks.Add(new TaskEntity
        {
            Id = _nextId++,
            Title = "Learn REST APIs",
            Description = "Study REST principles and HTTP methods"
        });
        _tasks.Add(new TaskEntity
        {
            Id = _nextId++,
            Title = "Implement SignalR",
            Description = "Create real-time communication features"
        });
    }

    public List<TaskEntity> GetAllTasks() => _tasks;
    public TaskEntity? GetTaskById(int id) => _tasks.FirstOrDefault(t => t.Id == id);

    public TaskEntity AddTask(TaskEntity task)
    {
        task.Id = _nextId++;
        task.CreatedAt = DateTime.UtcNow;
        _tasks.Add(task);
        return task;
    }

    public TaskEntity? UpdateTask(int id, TaskEntity task)
    {
        var existing = GetTaskById(id);
        if (existing == null) return null;
        existing.Title = task.Title;
        existing.Description = task.Description;
        existing.IsCompleted = task.IsCompleted;
        return existing;
    }

    public bool DeleteTask(int id)
    {
        var task = GetTaskById(id);
        if (task == null) return false;
        return _tasks.Remove(task);
    }
}