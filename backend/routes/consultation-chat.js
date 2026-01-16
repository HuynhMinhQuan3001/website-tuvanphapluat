const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');

// POST /api/consultation-chat/init - Initialize chat for consultation
router.post('/init', async (req, res) => {
  try {
    const { consultationId, userName, userEmail } = req.body;
    
    if (!consultationId || !userName || !userEmail) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin bắt buộc'
      });
    }
    
    // Create conversation ID based on consultation ID
    const conversationId = `consultation-${consultationId}`;
    
    // Create a temporary token for the user to join WebSocket
    const token = jwt.sign(
      { 
        consultationId,
        userName,
        userEmail,
        conversationId,
        role: 'user'
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(200).json({
      success: true,
      message: 'Khởi tạo chat thành công',
      data: {
        conversationId,
        token,
        consultationId,
        userName
      }
    });
  } catch (error) {
    console.error('Error initializing consultation chat:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi khởi tạo chat'
    });
  }
});

// GET /api/consultation-chat/:consultationId/messages - Get chat history for consultation
router.get('/:consultationId/messages', async (req, res) => {
  try {
    const { consultationId } = req.params;
    const conversationId = `consultation-${consultationId}`;
    
    const messages = await Message.find({ 
      consultationId,
      conversationId 
    })
    .sort({ timestamp: 1 })
    .limit(100);
    
    res.status(200).json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Error fetching consultation messages:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy lịch sử tin nhắn'
    });
  }
});

// POST /api/consultation-chat/admin-token - Get admin token for consultation chat
router.post('/admin-token', async (req, res) => {
  try {
    const { consultationId } = req.body;
    
    if (!consultationId) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu ID lịch tư vấn'
      });
    }
    
    const conversationId = `consultation-${consultationId}`;
    
    // Create admin token for this consultation
    const token = jwt.sign(
      { 
        consultationId,
        conversationId,
        role: 'admin',
        userName: 'Admin',
        userId: 'admin'
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(200).json({
      success: true,
      data: {
        conversationId,
        token,
        consultationId
      }
    });
  } catch (error) {
    console.error('Error creating admin token:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo token admin'
    });
  }
});

// POST /api/consultation-chat/start-with-user - Start chat with any user
router.post('/start-with-user', async (req, res) => {
  try {
    const { userId, userName, userEmail } = req.body;
    
    if (!userId || !userName || !userEmail) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin người dùng'
      });
    }
    
    // Create conversation ID for this user
    const conversationId = `user-${userId}`;
    
    // Create a temporary token for admin to chat with this user
    const token = jwt.sign(
      {
        userId,
        userName,
        userEmail,
        conversationId,
        role: 'admin'
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(200).json({
      success: true,
      message: 'Tạo cuộc trò chuyện thành công',
      data: {
        conversationId,
        token,
        userId,
        userName,
        userEmail
      }
    });
  } catch (error) {
    console.error('Error starting chat with user:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tạo cuộc trò chuyện'
    });
  }
});

module.exports = router;