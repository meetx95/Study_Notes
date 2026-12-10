const cors = require("cors");
const express = require("express");
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);
// Get request route
app.get("/", (req, res) => {
  res.send("Yokoso, watashi no Soul Society e");
});

app.get("/about", (req, res) => {
  res.send("Genryūsai Shigekuni Yamamoto - Bankai: Zanka no Tachi");
});

app.get("/Main", (req, res) => {
  res.send("Itchigo Kurosaki - Bankai: Tensa Zangetsu");
});

// JSON response route
app.get("/name", (req, res) => {
  res.json([
    { id: 1, name: "Ichigo Kurosaki", bankai: "Tensa Zangetsu" },
    { id: 2, name: "Rukia Kuchiki", bankai: "Hakka no Togame" },
    { id: 3, name: "Renji Abarai", bankai: "Sōō Zabimaru" },
    { id: 4, name: "Byakuya Kuchiki", bankai: "Senbonzakura Kageyoshi" },
    { id: 5, name: "Tōshirō Hitsugaya", bankai: "Daiguren Hyōrinmaru" },
    { id: 6, name: "Kenpachi Zaraki", bankai: "Nozarashi" },
    { id: 7, name: "Sajin Komamura", bankai: "Kokujo Tengen Myo'o" },
  ]);
});

// Dynamic route parameter
app.get("/name/:id", (req, res) => {
  const id = Number(req.params.id);

  const characters = [
    { id: 1, name: "Ichigo Kurosaki", bankai: "Tensa Zangetsu" },
    { id: 2, name: "Rukia Kuchiki", bankai: "Hakka no Togame" },
    { id: 3, name: "Renji Abarai", bankai: "Sōō Zabimaru" },
  ];

  const requestCharacter = characters.find((character) => character.id === id);
  res.json(requestCharacter);
});

// Front-end route
app.get("/message", (req, res) => {
  res.json({ message: "Hola, watashi no Soul Society e from backend" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
