require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/products.model.js");
const express = require("express");
const app = express();
const productRoute = require("./routes/products.route");

//connect to database-->
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });

//middleware-->
app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Hello world from Express!");
});

//routes-->
app.use("/api/products", productRoute);
//todo: ALL CRUD OPERTIONS DONE!

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`listening to port:  ${PORT}...`);
});
