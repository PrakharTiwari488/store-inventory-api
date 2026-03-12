const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


// Add Product
router.post("/add", async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.json(savedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get All Products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});


// Get Product by ID
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});


// Update Product
router.put("/:id", async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedProduct);
});


// Delete Product
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});
// Search Product by Name
router.get("/search/:name", async (req, res) => {
  try {
    const products = await Product.find({
      name: { $regex: req.params.name, $options: "i" }
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Filter Products by Category
router.get("/category/:category", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;