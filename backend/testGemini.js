const { GoogleGenerativeAI } = require('@google/generative-ai');

// Force use new API key
const API_KEY = 'AIzaSyCQcQITUPD7QRizx5tiLX0ybPoWh3j7LUY';

console.log('Testing Gemini API...');
console.log('Using API Key (first 10 chars):', API_KEY.substring(0, 10) + '...');

async function testGemini() {
  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const result = await model.generateContent('Xin chào, test API key mới');
    const response = result.response;

    console.log('✅ Gemini API works!');
    console.log('Response:', response.text());
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testGemini();