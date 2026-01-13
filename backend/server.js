const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const pizzaRoutes = require("./routes/pizza");
const ingredientRoutes = require("./routes/ingredients");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pizzas", pizzaRoutes);
app.use("/api/ingredients", ingredientRoutes);



mongoose
  .connect("mongodb://127.0.0.1:27017/pizzeria")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend running");
});



const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});