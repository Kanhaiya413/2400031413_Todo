// src/App.js
import React, { useState } from "react";

function App() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add task (if not empty)
  const handleAdd = () => {
    const trimmed = taskText.trim();
    if (!trimmed) return;
    // Create a simple unique id using timestamp
    const newTask = { id: Date.now(), text: trimmed };
    setTasks((prev) => [newTask, ...prev]); // newest first
    setTaskText("");
  };

  // Remove task by id
  const handleRemove = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Enter key triggers add
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>To-Do List</h1>

      <div style={styles.inputRow}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.addButton}>
          Add
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.length === 0 && <li style={styles.empty}>No tasks yet</li>}
        {tasks.map((task) => (
          <li key={task.id} style={styles.listItem}>
            <span>{task.text}</span>
            <button
              onClick={() => handleRemove(task.id)}
              style={styles.removeButton}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 640,
    margin: "40px auto",
    padding: 20,
    fontFamily: "Arial, sans-serif",
  },
  title: { marginBottom: 20, textAlign: "center" },
  inputRow: { display: "flex", gap: 8, marginBottom: 16 },
  input: { flex: 1, padding: "8px 10px", fontSize: 16 },
  addButton: {
    padding: "8px 14px",
    fontSize: 16,
    cursor: "pointer",
  },
  list: { listStyle: "none", padding: 0, marginTop: 10 },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 10px",
    border: "1px solid #ddd",
    marginBottom: 8,
    borderRadius: 4,
    alignItems: "center",
  },
  removeButton: {
    padding: "6px 10px",
    cursor: "pointer",
  },
  empty: { color: "#666", padding: 8 },
};

export default App;
