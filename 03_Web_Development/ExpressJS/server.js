const cors = require("cors");
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Express.js");
});

// About route
app.get("/about", (req, res) => {
  res.send("This is the About page");
});

// JSON route
app.get("/name", (req, res) => {
  res.json([
    { id: 1, name: "Ichigo Kurosaki" },
    { id: 2, name: "Rukia Kuchiki" },
    { id: 3, name: "Renji Abarai" },
  ]);
});

// Dynamic route
app.get("/name/:id", (req, res) => {
  const id = Number(req.params.id);

  const characters = [
    { id: 1, name: "Ichigo Kurosaki" },
    { id: 2, name: "Rukia Kuchiki" },
    { id: 3, name: "Renji Abarai" },
  ];

  const character = characters.find((item) => item.id === id);

  if (!character) {
    return res.status(404).json({
      message: "Character not found",
    });
  }

  res.json(character);
});

// Frontend message
app.get("/message", (req, res) => {
  res.json({
    message: "Hello from Express Backend!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
