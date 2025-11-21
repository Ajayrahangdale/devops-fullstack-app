import React, { useEffect, useState } from "react";
import axios from "axios";

// Backend API URL
const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  // Load all tasks when component loads
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch tasks from backend
  async function fetchTasks() {
    try {
      const res = await axios.get(`${API}/tasks`);
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  }

  // Submit new task
  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post(`${API}/tasks`, form);
      setForm({ title: "", description: "" });
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  }

  return (
    <div>
      <h2>Tasks</h2>

      <form onSubmit={submit} style={{ marginBottom: 12 }}>
        <input
          required
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.length > 0 ? (
          tasks.map((t) => (
            <li key={t._id}>
              <strong>{t.title}</strong> — {t.description}
            </li>
          ))
        ) : (
          <p>No tasks found</p>
        )}
      </ul>
    </div>
  );
}
