const axios = require('axios');

// Test config
const API_URL = 'http://localhost:5000';
const TEST_TOKEN = 'test_token_123';
const TEST_MESSAGE = 'Xin chào, đây là tin nhắn test.';

async function runTests() {
    try {
        console.log('=== Starting API Tests ===');
        
        // Test 1: Chat without token
        console.log('\nTest 1: Chat without token');
        try {
            const response1 = await axios.post(`${API_URL}/api/chat/chat`, {
                message: TEST_MESSAGE
            });
            console.log('Response:', response1.data);
        } catch (error) {
            console.error('Error:', error.response?.data || error.message);
        }

        // Test 2: Chat with token
        console.log('\nTest 2: Chat with token');
        try {
            const response2 = await axios.post(
                `${API_URL}/api/chat/chat`,
                { message: TEST_MESSAGE },
                {
                    headers: {
                        'Authorization': `Bearer ${TEST_TOKEN}`
                    }
                }
            );
            console.log('Response:', response2.data);
        } catch (error) {
            console.error('Error:', error.response?.data || error.message);
        }

        // Test 3: Get history without token
        console.log('\nTest 3: Get history without token');
        try {
            const response3 = await axios.get(`${API_URL}/api/chat/history`);
            console.log('Response:', response3.data);
        } catch (error) {
            console.error('Error:', error.response?.data || error.message);
        }

        // Test 4: Get history with token
        console.log('\nTest 4: Get history with token');
        try {
            const response4 = await axios.get(
                `${API_URL}/api/chat/history`,
                {
                    headers: {
                        'Authorization': `Bearer ${TEST_TOKEN}`
                    }
                }
            );
            console.log('Response:', response4.data);
        } catch (error) {
            console.error('Error:', error.response?.data || error.message);
        }

    } catch (error) {
        console.error('Test failed:', error);
    }
}

// Run tests
runTests();