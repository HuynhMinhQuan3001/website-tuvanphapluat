const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: function() {
      // Password chỉ required khi authProvider là 'local'
      return this.authProvider === 'local';
    }
  },
  email: {
    type: String,
    sparse: true, // Cho phép null/undefined và vẫn giữ unique constraint
    index: true
  },
  displayName: {
    type: String
  },
  photoURL: {
    type: String
  },
  firebaseUid: {
    type: String,
    sparse: true
  },
  authProvider: {
    type: String,
    enum: ['local', 'google'],
    default: 'local'
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLoginAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);