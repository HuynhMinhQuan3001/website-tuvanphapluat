const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function checkAvailableModels() {
    try {
        console.log('🔍 Checking API key...');
        console.log('API Key:', process.env.GOOGLE_API_KEY ? '✅ Configured' : '❌ Missing');

        const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

        console.log('\n📋 Attempting to list available models...');

        // Try to get generative models
        try {
            const models = await genAI.listModels();
            console.log('✅ Available models:');
            models.forEach(model => {
                console.log(`  - ${model.name} (${model.displayName})`);
                console.log(`    Supported methods: ${model.supportedGenerationMethods?.join(', ')}`);
            });
        } catch (listError) {
            console.log('❌ Cannot list models:', listError.message);
        }

        // Test specific models manually
        const testModels = [
            'gemini-1.5-flash',
            'gemini-1.5-pro',
            'gemini-pro',
            'gemini-pro-vision',
            'text-bison-001',
            'chat-bison-001'
        ];

        console.log('\n🧪 Testing individual models...');

        for (const modelName of testModels) {
            try {
                console.log(`Testing ${modelName}...`);
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello");
                console.log(`✅ ${modelName} - WORKING`);
                console.log(`   Response: ${result.response.text().substring(0, 100)}...`);
            } catch (error) {
                console.log(`❌ ${modelName} - FAILED: ${error.message}`);
            }
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

checkAvailableModels();