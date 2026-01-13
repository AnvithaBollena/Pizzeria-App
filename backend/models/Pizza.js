const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  id: String,
  iname: String
});

const toppingSchema = new mongoose.Schema({
  id: String,
  tname: String
});

const pizzaSchema = new mongoose.Schema({
  id: String,
  type: String,          
  name: String,
  price: String,
  description: String,
  image: String,
  ingredients: [ingredientSchema],
  topping: [toppingSchema]
});

module.exports = mongoose.model("Pizza", pizzaSchema);
