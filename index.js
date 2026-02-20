require("dotenv").config();     // require dotenv
const express = require("express");
const app = express();
const port = process.env.PORT;
// const port = 3000;


app.get("/", (req, res) => {
  res.send("Hello world!");
})

app.get("/twitter", (req, res) => {
  res.send("This is my twitter in my app");
})

app.get("/login", (req, res) => {
  res.send("<input type='text' />");
})

app.get("/signup", (req, res) => {
  res.send("<p>Welcom to Signup</p>");
})

app.listen(port, () => {
  console.log(`Example app is listening on ${port}.`);
  
})