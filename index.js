const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;
const USERS_FILE = "./users.json";

app.use(cors());
app.use(bodyParser.json());

app.get("/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  res.json(users);
});
app.get("/users/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(USERS_FILE));
  const index = users.findIndex((u) => u.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "User not found" });
  users[index] = { ...users[index], ...req.body };
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json(users[index]);
});

app.delete("/users/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(USERS_FILE));
  users = users.filter((u) => u.id != req.params.id);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.json({ message: "User deleted" });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
