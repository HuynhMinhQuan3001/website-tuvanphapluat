const express = require('express');
const router = express.Router();
const { GeminiService } = require('../ai/geminiService');
const ragService = require('../services/ragService');
const authMiddleware = require('../middleware/auth');

// Initialize services
const geminiService = new GeminiService();

// Apply auth middleware only to sensitive routes (not needed for basic AI queries)
// router.use(authMiddleware);

// AI query with RAG enhancement
router.post('/query', async (req, res) => {
    try {
        const { query, useQuickResponse = false, useRAG = false } = req.body;

        if (!query) {
            return res.status(400).json({
                success: false,
                error: 'Query is required'
            });
        }

        console.log('\n=== AI Query Request ===');
        console.log('Query:', query);
        console.log('User ID:', req.userId);
        console.log('Use Quick Response:', useQuickResponse);
        console.log('Use RAG:', useRAG);

        let response;
        let source = 'gemini_api';
        let sources = [];

        // Check if query is about legal documents/forms
        const isDocumentQuery = /mẫu đơn|quy trình|khởi kiện|hồ sơ|thủ tục/.test(query.toLowerCase());

        // Use RAG for document queries or when explicitly requested
        if (useRAG || isDocumentQuery) {
            try {
                console.log('🔍 Using RAG for document query...');
                const result = await ragService.processQuery(query);

                response = result.response;
                sources = result.sources;
                source = 'rag_response';
                console.log('✅ RAG response generated successfully');
            } catch (ragError) {
                console.log('⚠️ RAG failed, falling back to Gemini');
                // Fallback to Gemini
                response = await geminiService.generateResponse(query);
                source = 'gemini_fallback';
            }
        } else if (useQuickResponse) {
            // Use quick response for simple queries
            response = await geminiService.generateQuickResponse(query);
            source = 'gemini_quick';
        } else {
            // Use full Gemini response
            try {
                response = await geminiService.generateResponse(query);
                source = 'gemini_api';
            } catch (geminiError) {
                console.log('⚠️ Gemini API failed, using quick response fallback');
                // Fallback to quick response
                const { generateResponse } = require('../ai/quickResponse');
                response = await generateResponse(query);
                source = 'quick_response';
            }
        }

        console.log('✅ AI Response generated from:', source);

        res.json({
            success: true,
            response,
            source,
            sources
        });
    } catch (error) {
        console.error('❌ Error processing AI query:', error);
        res.status(500).json({
            success: false,
            error: 'AI service temporarily unavailable. Please try again later.',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// Quick response endpoint for faster replies
router.post('/quick', async (req, res) => {
    try {
        const { query } = req.body;

        if (!query) {
            return res.status(400).json({
                success: false,
                error: 'Query is required'
            });
        }

        const response = await geminiService.generateQuickResponse(query);

        res.json({
            success: true,
            response,
            source: 'gemini_quick'
        });
    } catch (error) {
        console.error('❌ Error with quick response:', error);
        res.status(500).json({
            success: false,
            error: 'Quick AI service temporarily unavailable.'
        });
    }
});

// Search legal documents
router.get('/search', async (req, res) => {
    try {
        const { q: query, limit = 10 } = req.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Search query is required'
            });
        }

        console.log('🔍 Searching documents for:', query);

        const documents = await ragService.searchDocuments(query, parseInt(limit));

        res.json({
            success: true,
            documents: documents,
            count: documents.length
        });
    } catch (error) {
        console.error('Document search error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get document categories and types
router.get('/categories', async (req, res) => {
    try {
        const LegalDocument = require('../models/LegalDocument');

        const categories = await LegalDocument.distinct('category');
        const types = await LegalDocument.distinct('type');

        res.json({
            success: true,
            categories: categories,
            types: types
        });
    } catch (error) {
        console.error('Get categories error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Health check for AI service
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'AI service is running',
        services: {
            gemini_api: !!process.env.GOOGLE_API_KEY,
            rag_service: true,
            quick_response: true
        }
    });
});

module.exports = router;