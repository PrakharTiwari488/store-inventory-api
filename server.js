const connectDB = require("./config/db");
const express = require("express");
const productRoutes = require("./routes/productRoutes");
const app = express();
connectDB();
app.use(express.json());
app.use("/api/products", productRoutes);
app.get("/", (req, res) => {
    res.send("Store Inventory API is running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});