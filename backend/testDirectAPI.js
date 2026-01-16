require('dotenv').config();

async function testDirectAPI() {
    const API_KEY = process.env.GOOGLE_API_KEY;

    console.log('🔍 Testing direct REST API calls...');
    console.log('API Key:', API_KEY ? `${API_KEY.substring(0, 10)}...` : 'Missing');

    // Test 1: Try to list models via REST API
    console.log('\n📋 Testing model listing...');
    try {
        const listResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
        console.log('Status:', listResponse.status);

        if (listResponse.ok) {
            const data = await listResponse.json();
            console.log('✅ Models found:', data.models?.length || 0);
            data.models?.forEach(model => {
                console.log(`  - ${model.name} (${model.displayName})`);
            });
        } else {
            const error = await listResponse.text();
            console.log('❌ Failed to list models:', error);
        }
    } catch (error) {
        console.log('❌ Error listing models:', error.message);
    }

    // Test 2: Try different API endpoints
    const endpoints = [
        'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent',
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
        'https://generativelanguage.googleapis.com/v1/models/text-bison-001:generateText',
    ];

    for (const endpoint of endpoints) {
        console.log(`\n🧪 Testing: ${endpoint}`);
        try {
            const response = await fetch(`${endpoint}?key=${API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: "Hello, can you respond?"
                        }]
                    }]
                })
            });

            console.log('Status:', response.status);

            if (response.ok) {
                const data = await response.json();
                console.log('✅ SUCCESS!');
                console.log('Response:', JSON.stringify(data, null, 2).substring(0, 500));
            } else {
                const error = await response.text();
                console.log('❌ FAILED:', error);
            }
        } catch (error) {
            console.log('❌ ERROR:', error.message);
        }
    }
}

testDirectAPI().catch(console.error);