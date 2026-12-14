const express = require("express");
const app = express();

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Express Server!");
});

// GET API
// http://localhost:3000/students
app.get("/students", (req, res) => {
    res.send("Students List");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});