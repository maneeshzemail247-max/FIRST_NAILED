const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getStats, getAllBookings } = require('../controllers/adminController');
const { requestAdminLogin, verifyAdminLogin } = require('../controllers/adminAuthController');

// Middleware to check if high-level verified admin
const isVerifiedAdmin = (req, res, next) => {
  if (req.user.role !== 'admin' || !req.user.isVerifiedAdmin) {
    return res.status(403).json({ msg: 'Access Denied: Admin identity verification required.' });
  }
  next();
};

// Admin Login Routes (Passwordless OTP)
router.post('/login-request', requestAdminLogin);
router.post('/login-verify', verifyAdminLogin);

// Protected Admin Management Routes
router.get('/stats', auth, isVerifiedAdmin, getStats);
router.get('/bookings', auth, isVerifiedAdmin, getAllBookings);

module.exports = router;
