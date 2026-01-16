const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Lưu trữ tin nhắn trong memory để test
const chatHistory = {};

// Middleware xử lý token
app.use((req, res, next) => {
  console.log('=== Request ===');
  console.log('Path:', req.path);
  console.log('Method:', req.method);
  console.log('Headers:', req.headers);
  
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    console.log('Token found:', token.substring(0, 20) + '...');
    req.userId = '123'; // Giả lập user ID cho test
    req.isAuthenticated = true;
  } else {
    console.log('No token found');
    req.isAuthenticated = false;
  }
  next();
});

// API routes
app.post('/api/chat/chat', async (req, res) => {
  try {
    const { message } = req.body;
    console.log('Received message:', message);
    console.log('User authenticated:', req.isAuthenticated);
    
    // Tạo response
    const response = "Đây là câu trả lời test. Tôi đã nhận được tin nhắn của bạn: " + message;
    
    // Lưu vào history nếu user đã đăng nhập
    if (req.isAuthenticated) {
      if (!chatHistory[req.userId]) {
        chatHistory[req.userId] = [];
      }
      
      chatHistory[req.userId].push(
        {
          content: message,
          role: 'user',
          timestamp: new Date()
        },
        {
          content: response,
          role: 'assistant',
          timestamp: new Date()
        }
      );
      
      console.log('Updated history for user', req.userId);
      console.log('History length:', chatHistory[req.userId].length);
    }
    
    res.json({
      success: true,
      response,
      saved: req.isAuthenticated
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/chat/history', (req, res) => {
  try {
    if (!req.isAuthenticated) {
      return res.status(401).json({ 
        success: false, 
        message: 'Unauthorized' 
      });
    }
    
    const messages = chatHistory[req.userId] || [];
    console.log('Returning history for user', req.userId);
    console.log('History length:', messages.length);
    
    res.json({
      success: true,
      messages
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server đang chạy trên port ${PORT}`);
  console.log('Debug mode: ON');
});