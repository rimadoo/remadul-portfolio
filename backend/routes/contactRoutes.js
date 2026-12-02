import express from 'express';
import { Message } from '../models/Message.js';

const router = express.Router();

/**
 * POST /api/contact
 * Saves a visitor's message into MongoDB.
 */
router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  try {
    const saved = await Message.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || 'Portfolio Inquiry',
      message: message.trim()
    });

    return res.status(201).json({
      success: true,
      message: 'Message saved to MongoDB!',
      id: saved._id
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save message to database.' });
  }
});

/**
 * GET /api/contact?key=YOUR_ADMIN_KEY
 * Lets you view everyone who texted you from MongoDB.
 */
router.get('/', async (req, res) => {
  const adminKey = process.env.ADMIN_KEY;
  if (adminKey && req.query.key !== adminKey) {
    return res.status(401).json({ error: 'Unauthorized: invalid admin key.' });
  }

  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);
    return res.status(200).json({ count: messages.length, messages });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch messages.' });
  }
});

export default router;
