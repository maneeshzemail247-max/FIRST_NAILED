const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  const { service, date, slot, serviceType, fullAddress, city, state, pincode, paymentMethod, paymentId } = req.body;
  try {
    if (serviceType === 'Home Service') {
      if (!fullAddress || !city || !state || !pincode) {
        return res.status(400).json({ msg: 'All location fields are required for Home Service.' });
      }
    }

    const existing = await Booking.findOne({ date, slot, status: { $ne: 'cancelled' }, user: req.user.id });
    if (existing) {
      return res.status(400).json({ msg: 'You have already booked this slot.' });
    }

    const newBooking = new Booking({
      user: req.user.id,
      service,
      date,
      slot,
      serviceType: serviceType || 'Parlour Visit',
      paymentMethod: paymentMethod || 'Online',
      paymentStatus: paymentMethod === 'Online' ? 'completed' : 'pending',
      paymentId: paymentId || null,
      location: serviceType === 'Home Service' ? {
        fullAddress,
        city,
        state,
        pincode
      } : {
        fullAddress: "Beside Bible Faith Lutheran Church",
        city: "Guntur",
        state: "Andhra Pradesh",
        pincode: "522001"
      }
    });
    
    const booking = await newBooking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('service', ['name', 'price']);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { new: true }
    );
    res.json(booking);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ msg: 'Booking not found' });
    
    if (booking.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    
    booking.status = 'cancelled';
    await booking.save();
    res.json({ msg: 'Booking cancelled', booking });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
