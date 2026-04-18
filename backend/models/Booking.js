const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
  date: { type: Date, required: true },
  slot: { type: String, required: true },
  status: { type: String, default: 'pending' },
  
  serviceType: { type: String, enum: ['Home Service', 'Parlour Visit'], default: 'Parlour Visit' },
  paymentMethod: { type: String, enum: ['Online', 'Cash on Spot'], default: 'Online' },
  paymentStatus: { type: String, default: 'pending' },
  paymentId: { type: String }, // Razorpay Payment ID

  location: {
    fullAddress: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String }
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);
