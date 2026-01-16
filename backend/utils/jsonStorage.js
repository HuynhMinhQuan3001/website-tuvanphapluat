const fs = require('fs').promises;
const path = require('path');

const STORAGE_DIR = path.join(__dirname, '../data');
const CHAT_HISTORY_FILE = 'chat-history.json';

// Đảm bảo thư mục tồn tại
async function ensureStorageDir() {
    try {
        await fs.mkdir(STORAGE_DIR, { recursive: true });
    } catch (error) {
        console.error('Error creating storage directory:', error);
    }
}

// Đọc lịch sử chat
async function readChatHistory() {
    try {
        const filePath = path.join(STORAGE_DIR, CHAT_HISTORY_FILE);
        console.log('Reading chat history from:', filePath);
        
        try {
            const data = await fs.readFile(filePath, 'utf8');
            console.log('Successfully read chat history file');
            return JSON.parse(data);
        } catch (error) {
            if (error.code === 'ENOENT') {
                console.log('Chat history file does not exist yet, creating empty history');
                await fs.writeFile(filePath, '{}', 'utf8');
                return {};
            }
            throw error;
        }
    } catch (error) {
        console.error('Error reading chat history:', error);
        return {};
    }
}

// Lưu lịch sử chat
async function saveChatHistory(userId, messages) {
    try {
        if (!userId) {
            console.error('Cannot save chat history: No userId provided');
            return false;
        }

        console.log('\n=== Saving Chat History to JSON ===');
        console.log('User ID:', userId);
        console.log('Message count:', messages.length);

        await ensureStorageDir();
        console.log('Storage directory checked');

        // Đọc dữ liệu hiện tại
        let allHistory = await readChatHistory();
        console.log('Current history entries:', Object.keys(allHistory).length);

        // Cập nhật hoặc thêm mới lịch sử chat cho user
        allHistory[userId] = messages;

        // Lưu file với format JSON đẹp hơn
        const filePath = path.join(STORAGE_DIR, CHAT_HISTORY_FILE);
        console.log('Saving to:', filePath);
        const jsonData = JSON.stringify(allHistory, null, 2);

        await fs.writeFile(filePath, jsonData, 'utf8');
        console.log('Chat history saved successfully to:', filePath);

        // Verify save (optional, can be skipped for performance)
        try {
            const saved = await fs.readFile(filePath, 'utf8');
            const savedData = JSON.parse(saved);
            console.log('Verified save - entries:', Object.keys(savedData).length);
            console.log(`User ${userId} has ${savedData[userId]?.length || 0} messages`);
        } catch (verifyError) {
            console.warn('Could not verify save:', verifyError.message);
        }

        return true;
    } catch (error) {
        console.error('Error saving chat history:', error);
        return false;
    }
}

// Lấy lịch sử chat của một user
async function getUserChatHistory(userId) {
    try {
        if (!userId) {
            console.error('Cannot get chat history: No userId provided');
            return [];
        }

        console.log('\n=== Getting Chat History ===');
        console.log('User ID:', userId);

        const allHistory = await readChatHistory();
        console.log('Total history entries:', Object.keys(allHistory).length);

        const userHistory = allHistory[userId] || [];
        console.log('Found messages for user:', userHistory.length);

        return userHistory;
    } catch (error) {
        console.error('Error getting user chat history:', error);
        return [];
    }
}

module.exports = {
    saveChatHistory,
    getUserChatHistory
};