const express = require('express');
const router = express.Router();
const quickResponse = require('../ai/quickResponse');
const ChatHistory = require('../models/ChatHistory');
const authMiddleware = require('../middleware/auth');

// Apply middlewares
router.use(authMiddleware);

// Gửi tin nhắn và nhận phản hồi
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    console.log('\n=== New Chat Request ===');
    console.log('Message:', message);
    console.log('Auth Headers:', req.headers.authorization);
    console.log('Auth Status:', req.isAuthenticated);
    console.log('User ID:', req.userId);
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    // Tạo quick response
    console.log('Generating quick response...');
    const aiResponse = await quickResponse.generateResponse(message);
    console.log('Response received:', aiResponse?.substring(0, 50) + '...');

    // Nếu user đã đăng nhập, lưu lịch sử chat vào MongoDB (simplified)
    if (req.isAuthenticated && req.userId) {
      console.log('\n=== Saving Chat History to MongoDB ===');
      console.log('User ID:', req.userId);

      try {
        // Use a simpler approach without the addMessage method to debug
        let chatHistory = await ChatHistory.findOne({ userId: req.userId });

        if (!chatHistory) {
          // Tạo mới nếu chưa có
          chatHistory = new ChatHistory({
            userId: req.userId,
            messages: []
          });
          console.log('Created new chat history for user:', req.userId);
        }

        // Add messages directly
        chatHistory.messages.push({
          content: message,
          role: 'user',
          timestamp: new Date()
        });

        chatHistory.messages.push({
          content: aiResponse,
          role: 'assistant',
          timestamp: new Date()
        });

        await chatHistory.save();
        console.log('Chat history saved successfully to MongoDB');
        console.log('Total messages:', chatHistory.messages.length);
      } catch (error) {
        console.error('Error saving chat history to MongoDB:', error);
        // Continue with response even if history save fails
      }
    } else {
      console.log('User not authenticated, skipping chat history save');
    }

    console.log('\n=== Sending Response ===');
    res.json({
      success: true,
      response: aiResponse,
      saved: req.isAuthenticated
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Lấy lịch sử chat (chỉ cho user đã đăng nhập) - simplified
router.get('/history', async (req, res) => {
  try {
    if (!req.isAuthenticated) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    console.log('Getting chat history from MongoDB for user:', req.userId);

    try {
      // Tìm chat history của user with timeout
      const chatHistory = await ChatHistory.findOne({ userId: req.userId })
        .maxTimeMS(5000) // 5 second timeout
        .exec();

      if (!chatHistory || !chatHistory.messages || chatHistory.messages.length === 0) {
        console.log('No chat history found for user:', req.userId);
        return res.json({
          success: true,
          messages: []
        });
      }

      console.log('Found', chatHistory.messages.length, 'messages in MongoDB');

      // Trả về messages theo thứ tự thời gian (cũ nhất trước)
      const sortedMessages = chatHistory.messages.sort((a, b) =>
        new Date(a.timestamp) - new Date(b.timestamp)
      );

      res.json({
        success: true,
        messages: sortedMessages
      });
    } catch (dbError) {
      console.error('Database query error:', dbError);
      return res.json({
        success: true,
        messages: []
      });
    }
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Xóa lịch sử chat
router.delete('/history', async (req, res) => {
  try {
    if (!req.isAuthenticated) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    console.log('Deleting chat history from MongoDB for user:', req.userId);

    const deletedHistory = await ChatHistory.findOneAndDelete({ userId: req.userId });

    if (!deletedHistory) {
      console.log('No chat history found to delete for user:', req.userId);
      return res.json({
        success: true,
        message: 'No chat history to delete'
      });
    }

    console.log('Chat history deleted successfully from MongoDB');
    console.log('Deleted messages count:', deletedHistory.messages.length);

    res.json({
      success: true,
      message: 'Chat history deleted successfully',
      deletedMessages: deletedHistory.messages.length
    });
  } catch (error) {
    console.error('Delete history error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;