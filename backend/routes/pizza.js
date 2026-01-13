const express = require("express");
const Pizza = require("../models/Pizza");
const pizzasData = require("../data/pizzas");

const router = express.Router();


router.get("/test", (req, res) => {
  res.send("Pizza routes working");
});


router.get("/seed", async (req, res) => {
  await Pizza.deleteMany({});
  await Pizza.insertMany(pizzasData);
  res.send("Pizzas seeded");
});


router.get("/", async (req, res) => {
  const pizzas = await Pizza.find();
  res.json(pizzas);
});

module.exports = router;
