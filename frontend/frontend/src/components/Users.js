// src/components/Users.js
import React, { useEffect, useState } from "react";
import axios from "axios";

// Backend API URL
const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });

  // Load all users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Fetch users from backend
  async function fetchUsers() {
    try {
      const res = await axios.get(`${API}/api/users`);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }

  // Submit form
  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/users`, form);
      setForm({ name: "", email: "" });
      fetchUsers(); // Reload users
    } catch (error) {
      console.error("Error adding user:", error);
    }
  }

  return (
    <div>
      <h2>Users</h2>

      <form onSubmit={submit} style={{ marginBottom: 12 }}>
        <input
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          required
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <button type="submit">Add User</button>
      </form>

      <ul>
        {users.length > 0 ? (
          users.map((u) => (
            <li key={u._id}>
              {u.name} — {u.email}
            </li>
          ))
        ) : (
          <p>No users found</p>
        )}
      </ul>
    </div>
  );
}
