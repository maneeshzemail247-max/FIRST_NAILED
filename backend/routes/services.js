const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const auth = require('../middleware/auth');

// Get all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// Create a service (admin only ideally, but we keep it simple)
router.post('/', auth, async (req, res) => {
  try {
    const newService = new Service(req.body);
    const service = await newService.save();
    res.json(service);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
