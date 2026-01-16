const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid password' });

    // Check if user account is active
    if (user.isActive === false) {
      console.log(`Login attempt for inactive user: ${username}`);
      return res.status(403).json({ message: 'Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.' });
    }

    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not set');
      return res.status(500).json({ message: 'JWT_SECRET is not configured on server' });
    }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch (err) {
    console.error('Auth login error:', err);
    res.status(500).json({ message: err?.message || 'Server error' });
  }
});
router.post('/register', async (req, res) => {
  const { username, password, email } = req.body;
  console.log('Register attempt:', { username, hasEmail: !!email });

  if (!username || !password) {
    console.log('Missing required fields');
    return res.status(400).json({ 
      success: false,
      message: 'Username and password are required' 
    });
  }

  try {
    // Check if username exists
    const existing = await User.findOne({ username });
    if (existing) {
      console.log('Username already exists:', username);
      return res.status(409).json({ 
        success: false,
        message: 'Username already taken' 
      });
    }

    // Create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const userData = {
      username,
      password: hashedPassword
    };
    
    // Only add email if provided
    if (email) {
      userData.email = email;
    }
    
    const user = new User(userData);
    
    console.log('Creating new user:', username);
    const savedUser = await user.save();
    console.log('User created:', savedUser._id);

    // Create token
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET is not set');
      return res.status(500).json({ 
        success: false,
        message: 'Server configuration error' 
      });
    }

    const token = jwt.sign(
      { userId: savedUser._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );

    console.log('Registration successful:', username);
    res.status(201).json({ 
      success: true,
      message: 'User created successfully', 
      token,
      username 
    });
  } catch (err) {
    console.error('Auth register error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Registration failed: ' + (err?.message || 'Server error') 
    });
  }
});

router.put('/change-password', async (req, res) => {
  const { username, currentPassword, newPassword } = req.body;
  console.log('Password change attempt:', { username });

  if (!username || !currentPassword || !newPassword) {
    console.log('Missing required fields for password change');
    return res.status(400).json({
      message: 'Username, current password, and new password are required'
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      message: 'New password must be at least 6 characters long'
    });
  }

  try {
    // Find user by username
    const user = await User.findOne({ username });
    if (!user) {
      console.log('User not found:', username);
      return res.status(401).json({ message: 'User not found' });
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      console.log('Invalid current password for user:', username);
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    // Check if new password is same as current
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      return res.status(400).json({
        message: 'New password must be different from current password'
      });
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await User.updateOne(
      { _id: user._id },
      { password: hashedNewPassword }
    );

    console.log('Password updated successfully for user:', username);
    res.json({
      message: 'Password updated successfully'
    });
  } catch (err) {
    console.error('Password change error:', err);
    res.status(500).json({
      message: 'Password change failed: ' + (err?.message || 'Server error')
    });
  }
});

// Admin endpoints for user management
router.get('/users', async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

router.put('/users/:id/toggle-status', async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Prevent deactivating admin users
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot deactivate admin users' });
    }
    
    // Toggle isActive status - explicitly check current value
    const currentStatus = user.isActive !== undefined ? user.isActive : true;
    user.isActive = !currentStatus;
    await user.save();
    
    console.log(`User ${user.username} status changed from ${currentStatus} to ${user.isActive}`);
    
    res.json({
      message: 'User status updated successfully',
      isActive: user.isActive
    });
  } catch (err) {
    console.error('Error toggling user status:', err);
    res.status(500).json({ message: 'Failed to update user status' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Prevent deletion of admin users
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin users' });
    }
    
    await User.findByIdAndDelete(id);
    
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ message: 'Failed to delete user' });
  }
});

module.exports = router;