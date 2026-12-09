const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Yokoso, watashi no Soul Society e");
});

app.get("/about", (req, res) => {
  res.send("Genryūsai Shigekuni Yamamoto - Bankai: Zanka no Tachi");
});

app.get("/Main", (req, res) => {
  res.send("Itchigo Kurosaki - Bankai: Tensa Zangetsu");
});

app.get("/second", (req, res) => {
  res.send("Shunsui kyoraku - Bankai: Katen Kyōkotsu: Karamatsu Shinjū");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
