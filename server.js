const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)

// Schema & Model
const ItemSchema = new mongoose.Schema({
  text: String
});

const Item = mongoose.model("Item", ItemSchema);

// --- Routes ---

// Get all items
app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// Create item
app.post("/items", async (req, res) => {
  const newItem = await Item.create({
    text: req.body.text
  });
  res.json(newItem);
});

// Delete item
app.delete("/items/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted", id: req.params.id });
});

// Start server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
