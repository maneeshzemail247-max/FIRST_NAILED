const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  const { items, totalAmount, paymentMethod, paymentId } = req.body;
  try {
    const newOrder = new Order({
      user: req.user.id,
      items,
      totalAmount,
      paymentMethod,
      paymentId: paymentId || null,
      paymentStatus: paymentMethod === 'Online' ? 'completed' : 'pending'
    });
    
    await newOrder.save();
    res.json(newOrder);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('items.product', ['name', 'price']);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
