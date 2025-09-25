 // Import Express
const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// Welcome/root route
app.get("/", (req, res) => {
  res.send("Welcome to the Playing Card API! Use /cards to manage your cards.");
});

// In-memory card collection
let cards = [];
let nextId = 1; // auto-incrementing ID

// GET all cards
app.get("/cards", (req, res) => {
  res.json(cards);
});

// GET a card by ID
app.get("/cards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find((c) => c.id === id);
  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

// POST a new card
app.post("/cards", (req, res) => {
  const { suit, value } = req.body;
  if (!suit || !value) {
    return res.status(400).json({ message: "Suit and value are required" });
  }
  const card = { id: nextId++, suit, value };
  cards.push(card);
  res.status(201).json(card);
});

// DELETE a card by ID
app.delete("/cards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex((c) => c.id === id);
  if (index !== -1) {
    const deletedCard = cards.splice(index, 1);
    res.json(deletedCard[0]);
  } else {
    res.status(404).json({ message: "Card not found" });
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
