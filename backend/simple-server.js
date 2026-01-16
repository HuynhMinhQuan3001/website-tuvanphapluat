const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Lưu trữ tạm thời trong memory
let messages = [];

app.post('/api/chat/chat', (req, res) => {
    const { message } = req.body;
    console.log('Received message:', message);
    
    // Lưu tin nhắn
    messages.push({
        message,
        timestamp: new Date()
    });
    
    // Trả về response đơn giản
    res.json({
        success: true,
        response: `Đã nhận: ${message}`
    });
});

app.get('/api/chat/history', (req, res) => {
    res.json({
        success: true,
        messages
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Simple test server running on port ${PORT}`);
});