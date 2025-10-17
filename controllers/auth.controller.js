const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ _id: user._id, email: user.email }, process.env.JWT_SECRET );
    return res.status(201).json({ message: 'User successfully signed up', user, token });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};

exports.signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(409).json({ message: 'Signin failed' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email or password incorrect' });
    }

    const token = jwt.sign({ _id: user._id, email: user.email }, process.env.JWT_SECRET );
    return res.status(201).json({ message: 'User successfully signed in', token });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};