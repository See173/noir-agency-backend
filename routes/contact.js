const express = require('express');
const router = express.Router();

let submissions = [];

router.post('/', (req, res) => {
  const { name, email, message, company } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required'
    });
  }

  const submission = {
    id: Date.now().toString(),
    name,
    email,
    message,
    company: company || '',
    createdAt: new Date().toISOString()
  };

  submissions.push(submission);
  console.log('New contact submission:', submission);

  res.json({
    success: true,
    message: 'Thank you! We will get back to you soon.',
    data: submission
  });
});

router.get('/', (req, res) => {
  res.json({
    success: true,
    data: submissions
  });
});

module.exports = router;
