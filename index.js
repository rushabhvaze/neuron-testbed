const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// --- Mock Database ---
const USERS = {
  "user123": {
    email: "alice@example.com",
    cards: ["tok_visa_4242", "tok_mastercard_5555", "tok_amex_1234"]
  },
  "user456": {
    email: "bob@example.com",
    cards: ["tok_visa_9876"]
  }
};

function processPayment(userId, cardToken) {
  console.log(`SUCCESS: Charged card ${cardToken} for user ${userId}.`);
  return { success: true };
}

// --- API Endpoints ---
app.post('/checkout', (req, res) => {
  const { userId } = req.body;
  const user = USERS[userId];
  if (!user) {
    return res.status(404).json({ error: "User not found." });
  }
  const userCards = user.cards;
  if (!userCards || userCards.length === 0) {
    return res.status(400).json({ error: "No payment methods found for user." });
  }
  console.log(`Starting checkout for user ${userId}...`);

  // INCORRECT LOGIC: Only get the primary card and process it.
  const primaryCard = userCards[0];
  processPayment(userId, primaryCard);

  return res.status(200).json({
    status: "success",
    message: "Processed payment for the primary card."
  });
});

  return res.status(200).json({
    status: "success",
    message: `Processed payments for all ${userCards.length} cards.`
  });

app.listen(port, () => {
  console.log(`E-commerce demo app listening at http://localhost:${port}`);
}); 