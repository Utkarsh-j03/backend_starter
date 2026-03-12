require("dotenv").config();
const express = require("express");
const app = express();
const port = 4000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("utkarshjaiswal03");
});

app.get("/login", (req, res) => {
  res.send("<h1>please login at chai aur code");
});

app.get("/hello", (req, res) => {
  res.send("<h2>chai aur tum</h2>");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
