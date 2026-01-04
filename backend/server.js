const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/recharge-plan-system');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Subscription Schema
const subscriptionSchema = new mongoose.Schema({
  username: String,
  planName: String,
  subscriptionDate: { type: Date, default: Date.now },
  duration: Number,
  status: { type: String, default: 'Active' },
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

// POST /subscribe endpoint
app.post('/subscribe', async (req, res) => {
  const { username, planName, duration } = req.body;

  if (!username || !planName || !duration) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const newSubscription = new Subscription({
    username,
    planName,
    duration,
  });

  try {
    await newSubscription.save();
    res.status(201).json({
      message: `Successfully subscribed ${username} to the ${planName} plan for ${duration} days.`,
      subscription: newSubscription,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating subscription', error });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
