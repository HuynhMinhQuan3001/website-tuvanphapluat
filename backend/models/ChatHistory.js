const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const chatHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  messages: [messageSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

// Cập nhật lastUpdated khi có tin nhắn mới
chatHistorySchema.pre('save', function(next) {
  this.lastUpdated = new Date();
  next();
});

// Static methods
chatHistorySchema.statics.findByUserId = function(userId) {
  return this.findOne({ userId }).sort({ lastUpdated: -1 });
};

chatHistorySchema.statics.getUserHistory = function(userId, limit = 100) {
  return this.findOne({ userId })
    .then(chat => {
      if (!chat) return [];
      // Return messages in chronological order (oldest first)
      return chat.messages.slice(-limit).reverse();
    });
};

// Instance methods - simplified for debugging
chatHistorySchema.methods.addMessage = function(content, role) {
  this.messages.push({
    content,
    role,
    timestamp: new Date()
  });
  this.lastUpdated = new Date();
  return this.save();
};

chatHistorySchema.methods.clearHistory = function() {
  this.messages = [];
  this.lastUpdated = new Date();
  return this.save();
};

module.exports = mongoose.model('ChatHistory', chatHistorySchema);