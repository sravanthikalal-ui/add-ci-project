const express = require("express");
const add = require("./index");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Add CI Project!");
});

app.get("/add", (req, res) => {
  const a = Number(req.query.a || 0);
  const b = Number(req.query.b || 0);
  res.send("Result: " + add(a, b));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
