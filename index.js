import express from "express";
import { MENU } from "./menu.js";
const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("🍜 Хоолны цэсний server ажиллаж байна!");
});
app.get("/count", (req, res) => {
  res.json(MENU.length);
});
app.get("/random", (req, res) => {
  const randomMenu = MENU[Math.floor(Math.random() * MENU.length)];
  res.json(randomMenu);
});
app.get("/name", (req, res) => {
  const name = MENU.map((menu) => menu.name);
  res.json(name);
});
app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((menu) => {
    if (menu.type === "drink") {
      return menu;
    }
  });
  res.json(drinks);
});
app.get("/cheap", (req, res) => {
  const cheap = MENU.filter((menu) => {
    if (menu.price < 5000) {
      return menu;
    }
  });
  res.json(cheap);
});
app.get("/popular", (req, res) => {
  const popular = MENU.filter((menu) => {
    if (menu.popular === true) {
      return menu;
    }
  });
  res.json(popular);
});
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
