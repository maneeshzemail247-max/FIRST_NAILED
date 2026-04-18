const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  createBooking, 
  getUserBookings, 
  updateBookingStatus, 
  cancelBooking 
} = require('../controllers/bookingController');

router.post('/', auth, createBooking);
router.get('/my-bookings', auth, getUserBookings);
router.put('/:id', auth, updateBookingStatus);
router.delete('/:id', auth, cancelBooking);

module.exports = router;
