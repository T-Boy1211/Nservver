const User = require('../models/user.model');

exports.getProfile = async (req, res) => {
  const { username } = req.params;
  const [firstName, lastName] = username.split('-');

  try {
    const user = await User.findOne({ firstName, lastName });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};

exports.editProfile = async (req, res) => {
  const { username } = req.params;
  const [firstName, lastName] = username.split('-');
  const { email } = req.body;

  try {
    const user = await User.findOneAndUpdate({ firstName, lastName }, { email }, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ message: 'Updated successful', user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};

exports.changeProfile = async (req, res) => {
  const { username } = req.params;
  const [firstName, lastName] = username.split('-');
  const { email } = req.body;

  try {
    const user = await User.findOneAndUpdate({ firstName, lastName }, { email }, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ message: 'User changed successfully', user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};

exports.deleteProfile = async (req, res) => {
  const { username } = req.params;
  const [firstName, lastName] = username.split('-');

  try {
    const user = await User.findOneAndDelete({ firstName, lastName });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ message: 'User deleted successfully', user });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error });
  }
};