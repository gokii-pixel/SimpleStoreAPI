const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "Smartphone", price: 2000 },
  { id: 2, name: "Laptop", price: 3000 },
  { id: 3, name: "PC Desktop", price: 4000 },
];

app.get("/", (req, res) => {
  res.send("Welcome to Home Page!");
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/products", (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "No products found" });
  }

  product.name = req.body.name;
  res.json(product);
});

//DELETE /products/:id → delete
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "Product removed." });
});

app.listen(8000, () => {
  console.log("The server is running: http://localhost:8000");
});
