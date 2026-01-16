const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/firebase - Handle Firebase authentication
router.post('/', async (req, res) => {
  try {
    const { idToken, uid, email, displayName, photoURL } = req.body;
    
    if (!idToken || !email) {
      return res.status(400).json({
        success: false,
        message: 'Missing required authentication data'
      });
    }

    // Check if user exists in database
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create new user if doesn't exist
      user = new User({
        username: email,
        email: email,
        displayName: displayName || email,
        photoURL: photoURL || '',
        firebaseUid: uid,
        authProvider: 'google',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      await user.save();
      console.log(`✅ New user created via Google: ${email}`);
    } else {
      // Update existing user with Firebase data
      user.displayName = displayName || user.displayName;
      user.photoURL = photoURL || user.photoURL;
      user.firebaseUid = uid;
      user.authProvider = 'google';
      user.lastLoginAt = new Date();
      user.updatedAt = new Date();
      
      await user.save();
      console.log(`✅ User logged in via Google: ${email}`);
    }

    // Generate JWT token for session
    const token = jwt.sign(
      { 
        userId: user._id.toString(),
        username: user.username,
        email: user.email,
        authProvider: 'google'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL
      }
    });
  } catch (error) {
    console.error('Firebase authentication error:', error);
    res.status(500).json({
      success: false,
      message: 'Authentication failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;