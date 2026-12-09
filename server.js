// A tiny made-up shop: one page and one list of products.
const express = require("express");
const _ = require("lodash");

const app = express();
const products = [
  { id: 1, name: "Sourdough loaf", price: 4.5 },
  { id: 2, name: "Seed bread", price: 5 },
  { id: 3, name: "Cinnamon bun", price: 2.25 },
];

app.use(express.static("public"));
app.get("/api/products", (req, res) => res.json(_.sortBy(products, "name")));

app.listen(process.env.PORT || 3000, () => console.log("The shop is open."));
