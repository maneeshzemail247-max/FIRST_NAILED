const express = require('express');
const router = express.Router();

router.get('/razorpay-key', (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID || 'rzp_test_YOUR_TEST_KEY_HERE' });
});

module.exports = router;
