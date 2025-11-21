const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://Admin:Ajay%402004@devops-fullstack-app-db.3qxwehw.mongodb.net/devopsdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Task Schema
const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const Task = mongoose.model("Task", TaskSchema);

// Routes
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.json({ message: "Task added!" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


const User = require("./models/user");

// Create User
app.post("/api/users", async (req, res) => {
  const { name, email } = req.body;
  const user = await User.create({ name, email });
  res.json(user);
});

// Get All Users
app.get("/api/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});