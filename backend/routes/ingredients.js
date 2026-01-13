const express = require("express");
const Ingredient = require("../models/Ingredient");
const ingredientsData = require("../data/ingredients");

const router = express.Router();


router.get("/seed", async (req, res) => {
  try {
    await Ingredient.deleteMany({});
    await Ingredient.insertMany(ingredientsData);
    res.status(200).send("Ingredients added successfully");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error seeding ingredients");
  }
});

router.get("/", async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.status(200).json(ingredients);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching ingredients");
  }
});

module.exports = router;
