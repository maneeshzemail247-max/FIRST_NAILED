const Booking = require('../models/Booking');
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

exports.getStats = async (req, res) => {
  try {
    const totalRevenue = await Order.aggregate([
      { $match: { orderStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);

    const activeBookings = await Booking.countDocuments({ status: 'confirmed' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    res.json({
      revenue: totalRevenue[0]?.total || 0,
      bookings: activeBookings,
      users: totalUsers
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user', 'name email').populate('service', 'name price');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
