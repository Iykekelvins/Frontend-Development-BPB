// SignalR Client Example - Plain JavaScript

// Create connection
const connection = new signalR.HubConnectionBuilder()
    .withUrl("/monitorhub")
    .withAutomaticReconnect()
    .build();

// Register event handlers
connection.on("GetId", (connectionId) => {
    console.log("Connected with ID:", connectionId);
    updateStatus("Connected: " + connectionId);
});

connection.on("ReceiveUpdate", (sensorId, value) => {
    console.log(`Sensor ${sensorId}: ${value}`);
    updateSensorValue(sensorId, value);
});

connection.on("ReceiveMessage", (message) => {
    console.log("Message:", message);
    addMessage(message);
});

// Start connection
async function startConnection() {
    try {
        await connection.start();
        console.log("SignalR Connected");
        updateStatus("Connected");
    } catch (err) {
        console.error("Connection error:", err);
        updateStatus("Error: " + err);
        setTimeout(startConnection, 5000);
    }
}

// Send reading to server
async function sendReading(sensorId, value) {
    try {
        await connection.invoke("SendReading", sensorId, value);
    } catch (err) {
        console.error("Send error:", err);
    }
}

// Send message
async function sendMessage(message) {
    try {
        await connection.invoke("SendMessage", message);
    } catch (err) {
        console.error("Send error:", err);
    }
}

// Join group
async function joinGroup(groupName) {
    try {
        await connection.invoke("AddClientToGroup", groupName);
        console.log("Joined group:", groupName);
    } catch (err) {
        console.error("Join group error:", err);
    }
}

// UI Helper functions
function updateStatus(status) {
    const statusEl = document.getElementById("status");
    if (statusEl) statusEl.textContent = status;
}

function updateSensorValue(sensorId, value) {
    const el = document.getElementById(sensorId);
    if (el) el.textContent = value.toFixed(2);
}

function addMessage(message) {
    const messagesEl = document.getElementById("messages");
    if (messagesEl) {
        const div = document.createElement("div");
        div.className = "message";
        div.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
        messagesEl.appendChild(div);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }
}

// Auto-start on load
startConnection();