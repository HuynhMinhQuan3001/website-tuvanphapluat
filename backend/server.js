const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
require('dotenv').config();

// Cấu hình global để sử dụng quickResponse
global.USE_QUICK_RESPONSE = true;

const app = express();
const server = http.createServer(app);

// Middleware
// Configure CORS to allow credentials and specific origin
app.use(cors({
  origin: ['http://localhost:5173', , 'http://localhost:3000', 'http://localhost:8080', 'http://localhost:5000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static files from uploads directory
app.use('/uploads', express.static('uploads'));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Connect to Database
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    console.log('🔄 Đang kết nối MongoDB...');

    // Options for newer MongoDB driver
    const options = {
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    };

    const conn = await mongoose.connect(mongoURI, options);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Test the connection
    await mongoose.connection.db.admin().ping();
    console.log('🏓 MongoDB ping successful');

    // Create indexes for models
    try {
      const User = require('./models/User');
      const ChatHistory = require('./models/ChatHistory');

      await User.createIndexes();
      console.log('✅ Created indexes for User model');

      await ChatHistory.createIndexes();
      console.log('✅ Created indexes for ChatHistory model');

    } catch (err) {
      console.error('⚠️ Error creating indexes:', err.message);
    }

    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Initialize database connection
connectDB().then(() => {
  console.log('🚀 Database connected, server ready');
}).catch(err => {
  console.error('❌ Failed to connect to database:', err);
});

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('📡 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ Mongoose disconnected from MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('🔒 MongoDB connection closed through app termination');
    process.exit(0);
  } catch (error) {
    console.error('Error during MongoDB connection closure:', error);
    process.exit(1);
  }
});

// Import models
const User = require('./models/User');
const ChatHistory = require('./models/ChatHistory');

// Schema cho Profile (để tương thích với API cũ)
const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  createdAt: { type: Date, default: Date.now },
  lastActive: { type: Date, default: Date.now }
});

const Profile = mongoose.model('Profile', profileSchema);

// Schema cho Chat cũ (để tương thích)
const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const chatSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  userId: { type: String, default: 'anonymous' },
  messages: [messageSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Chat = mongoose.model('Chat', chatSchema);

// Mount auth routes (login/register) handled by routes/auth.js
app.use('/api/auth', require('./routes/auth'));

// Mount Firebase auth routes
app.use('/api/auth/firebase', require('./routes/firebaseAuth'));

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Mount AI routes
app.use('/api/ai', require('./routes/ai'));

// Mount chat routes
app.use('/api/chat', require('./routes/chat'));

// Mount contact routes
app.use('/api/contact', require('./routes/contact'));

// Mount consultation chat routes
app.use('/api/consultation-chat', require('./routes/consultation-chat'));

// Mount documents routes
app.use('/api/documents', require('./routes/documents'));

// Simple request logger to help debugging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Debug endpoint (does not reveal secrets) to check DB and JWT config
app.get('/api/debug', (req, res) => {
  res.json({
    mongodbConnected: mongoose.connection.readyState === 1,
    jwtConfigured: !!process.env.JWT_SECRET,
    nodeEnv: process.env.NODE_ENV || 'development'
  });
});

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Backend đang chạy!',
    status: 'OK',
    mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// API Chat - Gửi tin nhắn
app.post('/api/chat/message', async (req, res) => {
  try {
    const { sessionId, sender, text, userId } = req.body;
    
    let chat = await Chat.findOne({ sessionId });
    
    if (!chat) {
      chat = new Chat({
        sessionId,
        userId: userId || 'anonymous',
        messages: []
      });
    }
    
    chat.messages.push({ sender, text, timestamp: new Date() });
    chat.updatedAt = new Date();
    await chat.save();
    
    console.log(`💬 Đã lưu tin nhắn: ${text.substring(0, 30)}...`);
    
    res.json({ 
      success: true, 
      message: chat.messages[chat.messages.length - 1]
    });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API Chat - Lấy tin nhắn
app.get('/api/chat/:sessionId', async (req, res) => {
  try {
    const chat = await Chat.findOne({ sessionId: req.params.sessionId });
    
    if (!chat) {
      return res.json({ messages: [] });
    }
    
    console.log(`📥 Lấy ${chat.messages.length} tin nhắn`);
    res.json({ messages: chat.messages });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API Chat - Xóa session
app.delete('/api/chat/:sessionId', async (req, res) => {
  try {
    await Chat.findOneAndDelete({ sessionId: req.params.sessionId });
    console.log(`🗑️ Đã xóa session: ${req.params.sessionId}`);
    res.json({ success: true, message: 'Đã xóa lịch sử chat' });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API Chat - Lấy tất cả sessions
app.get('/api/chat', async (req, res) => {
  try {
    const chats = await Chat.find()
      .sort({ updatedAt: -1 })
      .select('sessionId userId updatedAt messages');
    
    console.log(`📋 Lấy ${chats.length} sessions`);
    res.json({ chats });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API User - Tạo user
app.post('/api/user', async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    let existing = await Profile.findOne({ email });

    if (existing) {
      console.log(`👤 Profile đã tồn tại: ${email}`);
      return res.json({ success: true, user: existing, isExisting: true });
    }

    const user = new Profile({ name, email, phone });
    await user.save();

    console.log(`✅ Tạo profile mới: ${email}`);
    res.json({ success: true, user, isExisting: false });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API User - Lấy thông tin user
app.get('/api/user/:email', async (req, res) => {
  try {
    const user = await Profile.findOne({ email: req.params.email });

    if (!user) {
      return res.status(404).json({ error: 'User không tồn tại' });
    }

    res.json({ user });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// API User - Lấy tất cả users
app.get('/api/user', async (req, res) => {
  try {
    const users = await Profile.find().sort({ lastActive: -1 });
    console.log(`👥 Lấy ${users.length} profiles`);
    res.json({ users });
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Khởi động server với port từ file .env
const PORT = parseInt(process.env.PORT) || 5000;

// Start server with fixed port
function startServer() {
  server.listen(PORT, () => {
    console.log(`🚀 Server đang chạy trên: http://localhost:${PORT}`);
    console.log(`📡 API sẵn sàng tại: http://localhost:${PORT}/api`);
    console.log(`🔧 Backend port: ${PORT} - Cập nhật frontend nếu cần`);
    console.log(`🔌 WebSocket server running on ws://localhost:${PORT}`);

    // Lưu port vào file để frontend có thể đọc
    const fs = require('fs');
    fs.writeFileSync('.port', PORT.toString());
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`❌ Port ${PORT} is already in use. Please stop the other process or change the port in .env file.`);
    } else {
      console.error('❌ Server error:', error);
    }
    process.exit(1);
  });
}

// Initialize WebSocket server
const { createWebSocketServer } = require('./websocket-server');
createWebSocketServer(server);

startServer();