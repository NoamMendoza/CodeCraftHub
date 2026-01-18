const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (userData) => {
  const user = new User(userData);
  await user.save();
  return this.generateToken(user);
};

exports.login = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new Error('Invalid credentials');
  }
  return this.generateToken(user);
};

exports.generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
};