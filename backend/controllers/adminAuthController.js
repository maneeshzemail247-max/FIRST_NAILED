const User = require('../models/User');
const jwt = require('jsonwebtoken');

// IN-MEMORY OTP STORAGE
const otpStore = new Map();

// ALLOWED ADMINS (STRICT WHITELIST)
const ALLOWED_ADMINS = [
  { name: 'Maneesh', email: 'chilly1904@gmail.com', phone: '8341305007' },
  { name: 'Rajyalakshmi', email: 'maneesh.chilly@gmail.com', phone: '8008653072' }
];

exports.requestAdminLogin = async (req, res) => {
  const { email } = req.body;
  
  if (!email) return res.status(400).json({ msg: 'Email is required.' });

  const isAdmin = ALLOWED_ADMINS.find(a => a.email.toLowerCase() === email.toLowerCase());
  
  if (!isAdmin) {
    return res.status(403).json({ msg: 'Access Denied: This email is not authorized for admin access.' });
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Store OTP for 5 minutes
  otpStore.set(email.toLowerCase(), { 
    otp, 
    expires: Date.now() + 300000,
    phone: isAdmin.phone 
  });

  // LOG TO CONSOLE (Simulation of SMS Service)
  console.log(`-----------------------------------------`);
  console.log(`SECURE ADMIN AUTHENTICATION`);
  console.log(`To: ${isAdmin.name} (${isAdmin.phone})`);
  console.log(`OTP Code: ${otp}`);
  console.log(`-----------------------------------------`);

  res.json({ msg: `Verification code sent to your registered mobile ending in ${isAdmin.phone.slice(-4)}.` });
};

exports.verifyAdminLogin = async (req, res) => {
  const { email, otp } = req.body;
  
  const entry = otpStore.get(email.toLowerCase());
  
  // DEV BYPASS: 000000
  const isDevCode = otp === '000000';
  
  if (!isDevCode && (!entry || entry.otp !== otp || Date.now() > entry.expires)) {
    return res.status(400).json({ msg: 'Invalid or expired verification code.' });
  }

  // Clear OTP after use
  otpStore.delete(email.toLowerCase());

  // Find or Create the Admin User record in DB
  let user = await User.findOne({ email: email.toLowerCase() });
  
  if (!user) {
    // If not in DB, create them as admin (they are in our whitelist)
    const adminData = ALLOWED_ADMINS.find(a => a.email.toLowerCase() === email.toLowerCase());
    user = new User({
      name: adminData.name,
      email: adminData.email.toLowerCase(),
      password: 'PASSWORDLESS_ADMIN_' + Math.random(), // Secure random string
      role: 'admin'
    });
    await user.save();
  } else if (user.role !== 'admin') {
    user.role = 'admin';
    await user.save();
  }

  // Issue high-privilege JWT
  const payload = { 
    user: { 
      id: user.id, 
      role: 'admin',
      isVerifiedAdmin: true 
    } 
  };

  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '4h' }, (err, token) => {
    if (err) throw err;
    res.json({ 
      token, 
      user: { id: user.id, name: user.name, email: user.email, role: 'admin' },
      msg: 'Authentication successful. Welcome, ' + user.name
    });
  });
};
