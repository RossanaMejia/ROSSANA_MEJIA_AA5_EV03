// server.js
// Proyecto API - Evidencia GA7-220501096-AA5-EV03
// Autora: Rossana Mejía

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 4000;

app.use(bodyParser.json());

// "Base de datos" simulada
let users = [];
let tasks = [];

/* =============================
   Servicios de Usuarios
============================= */

// Registro
app.post("/users/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ msg: "Faltan datos" });

  const exists = users.find(u => u.username === username);
  if (exists) return res.status(400).json({ msg: "Usuario ya existe" });

  users.push({ username, password });
  res.json({ msg: "Usuario registrado exitosamente ✅" });
});

// Login
app.post("/users/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ msg: "Error de autenticación ❌" });

  res.json({ msg: "Login exitoso 🎉" });
});

/* =============================
   Servicios de Tareas
============================= */

// Crear tarea
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ msg: "La tarea necesita título" });

  const task = { id: tasks.length + 1, title, description: description || "", done: false };
  tasks.push(task);
  res.json({ msg: "Tarea creada", task });
});

// Listar tareas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Actualizar tarea
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) return res.status(404).json({ msg: "Tarea no encontrada" });

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.done = req.body.done ?? task.done;

  res.json({ msg: "Tarea actualizada", task });
});

// Eliminar tarea
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ msg: "Tarea eliminada" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 API corriendo en http://localhost:${PORT}`);
});
