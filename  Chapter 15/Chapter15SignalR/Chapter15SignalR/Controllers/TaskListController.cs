using Chapter15SignalR.Models;
using CommunicationExamples.Models;
using CommunicationExamples.Services;
using Microsoft.AspNetCore.Mvc;

namespace CommunicationExamples.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class TaskListController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TaskListController(ITaskService service) => _taskService = service;

    [HttpGet]
    public ActionResult<List<TaskEntity>> GetAll() => Ok(_taskService.GetAllTasks());

    [HttpGet("{id}")]
    public ActionResult<TaskEntity> GetById(int id)
    {
        var task = _taskService.GetTaskById(id);
        return task == null
            ? NotFound(new { message = $"Task {id} not found" })
            : Ok(task);
    }

    [HttpPost]
    public ActionResult<TaskEntity> Create([FromBody] TaskEntity newTask)
    {
        if (string.IsNullOrWhiteSpace(newTask.Title))
            return BadRequest(new { message = "Title is required" });

        var created = _taskService.AddTask(newTask);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    public ActionResult<TaskEntity> Update(int id, [FromBody] TaskEntity task)
    {
        var updated = _taskService.UpdateTask(id, task);
        return updated == null
            ? NotFound(new { message = $"Task {id} not found" })
            : Ok(updated);
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        return _taskService.DeleteTask(id)
            ? NoContent()
            : NotFound(new { message = $"Task {id} not found" });
    }

    [HttpPatch("{id}/complete")]
    public ActionResult<TaskEntity> MarkComplete(int id)
    {
        var task = _taskService.GetTaskById(id);
        if (task == null) return NotFound();
        task.IsCompleted = true;
        return Ok(task);
    }
}