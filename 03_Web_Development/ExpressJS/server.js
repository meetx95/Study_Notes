const express = require("express");
const app = express();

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
    {
      name: "Shunsui kyoraku",
      bankai: "Katen Kyōkotsu: Karamatsu Shinjū",
    },
    {
      name: "Byakuya Kuchiki",
      bankai: "Senbonzakura Kageyoshi",
    },
  ]);
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
