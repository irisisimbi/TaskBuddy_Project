
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "SECRET_KEY";

const users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
  { id: 2, username: 'user', password: 'user123', role: 'user' }
];

let tasks = [];

function authenticateToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

app.post('/login', (req, res) => {
  const user = users.find(u =>
    u.username === req.body.username &&
    u.password === req.body.password
  );

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, role: user.role }, SECRET);
  res.json({ token });
});

app.get('/tasks', authenticateToken, (req, res) => {
  res.json(tasks);
});

app.post('/tasks', authenticateToken, (req, res) => {
  const newTask = { id: Date.now(), ...req.body };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete('/tasks/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ message: "Admin only" });

  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ message: "Task deleted" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
