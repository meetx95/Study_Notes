const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post("/submit", (req, res) => {
  const username = req.body.username;
  const email = req.body.email;

  res.send(`
        <h2>Form Submitted Successfully!</h2>
        <p>Name: ${username}</p>
        <p>Email: ${email}</p>
    `);
});

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
