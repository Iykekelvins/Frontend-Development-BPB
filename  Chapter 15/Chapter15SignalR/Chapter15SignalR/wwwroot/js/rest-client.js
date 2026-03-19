// REST API Client Example - Plain JavaScript

const API_BASE = "/api/v1";

// GET all tasks
async function getAllTasks() {
    try {
        const response = await fetch(`${API_BASE}/tasklist`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const tasks = await response.json();
        console.log("Tasks:", tasks);
        return tasks;
    } catch (error) {
        console.error("GET error:", error);
        throw error;
    }
}

// GET task by ID
async function getTaskById(id) {
    try {
        const response = await fetch(`${API_BASE}/tasklist/${id}`);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Task not found");
            }
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("GET error:", error);
        throw error;
    }
}

// POST create new task
async function createTask(task) {
    try {
        const response = await fetch(`${API_BASE}/tasklist`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            if (response.status === 400) {
                const error = await response.json();
                throw new Error(error.message || "Bad request");
            }
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("POST error:", error);
        throw error;
    }
}

// PUT update task
async function updateTask(id, task) {
    try {
        const response = await fetch(`${API_BASE}/tasklist/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Task not found");
            }
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("PUT error:", error);
        throw error;
    }
}

// DELETE task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_BASE}/tasklist/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Task not found");
            }
            throw new Error(`HTTP ${response.status}`);
        }

        return true;
    } catch (error) {
        console.error("DELETE error:", error);
        throw error;
    }
}

// PATCH mark complete
async function markTaskComplete(id) {
    try {
        const response = await fetch(`${API_BASE}/tasklist/${id}/complete`, {
            method: 'PATCH'
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("PATCH error:", error);
        throw error;
    }
}

// GET all products (Minimal API)
async function getAllProducts() {
    try {
        const response = await fetch(`${API_BASE}/products`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("GET error:", error);
        throw error;
    }
}