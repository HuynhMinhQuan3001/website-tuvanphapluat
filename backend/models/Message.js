const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  conversationId: { type: String, required: true },
  senderId: { type: String, required: true },
  senderName: { type: String, required: true },
  senderRole: { type: String, enum: ['user', 'lawyer', 'admin'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  // Thêm trường để liên kết với lịch tư vấn
  consultationId: { type: String, required: false }
});

module.exports = mongoose.model('Message', messageSchema);