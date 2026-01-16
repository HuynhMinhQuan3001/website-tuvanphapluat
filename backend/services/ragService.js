const { GoogleGenerativeAI } = require('@google/generative-ai');
const { pipeline } = require('@xenova/transformers');
const LegalDocument = require('../models/LegalDocument');
const natural = require('natural');

class RAGService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    this.embedder = null;
    this.initEmbedder();
  }

  async initEmbedder() {
    try {
      console.log('🔄 Initializing embedder...');
      console.log('📦 Checking if @xenova/transformers is available...');
      
      // Set a timeout for embedder initialization
      const initPromise = pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Embedder initialization timeout')), 10000)
      );
      
      // Use transformers for embedding with timeout
      this.embedder = await Promise.race([initPromise, timeoutPromise]);
      console.log('✅ Embedder initialized successfully');
    } catch (error) {
      console.error('❌ Error initializing embedder:', error);
      console.error('❌ Error stack:', error.stack);
      // Fallback to simple text processing
      console.log('🔄 Using fallback simple text processing...');
      this.embedder = null;
    }
  }

  async generateEmbedding(text) {
    try {
      console.log('🔤 Generating embedding for text length:', text.length);
      console.log('🤖 Embedder available:', !!this.embedder);
      
      if (this.embedder) {
        console.log('⚙️ Using transformer embedder...');
        
        // Set a shorter timeout for embedding generation to avoid blocking
        const embedPromise = this.embedder(text, { pooling: 'mean', normalize: true });
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Embedding generation timeout')), 8000)
        );
        
        try {
          const result = await Promise.race([embedPromise, timeoutPromise]);
          const embedding = Array.from(result.data);
          console.log('✅ Transformer embedding generated, length:', embedding.length);
          return embedding;
        } catch (timeoutError) {
          console.error('⏰ Embedding generation timed out, using fallback:', timeoutError.message);
          // Fall back to simple embedding on timeout
          const tokens = natural.WordTokenizer.tokenize(text.toLowerCase());
          console.log('📝 Token count for fallback:', tokens.length);
          const embedding = this.simpleEmbedding(tokens);
          console.log('✅ Fallback embedding generated, length:', embedding.length);
          return embedding;
        }
      } else {
        console.log('🔄 Using fallback simple embedding...');
        // Fallback: Use simple TF-IDF like approach
        const tokens = natural.WordTokenizer.tokenize(text.toLowerCase());
        console.log('📝 Token count:', tokens.length);
        const embedding = this.simpleEmbedding(tokens);
        console.log('✅ Simple embedding generated, length:', embedding.length);
        return embedding;
      }
    } catch (error) {
      console.error('❌ Error generating embedding:', error);
      console.error('❌ Error stack:', error.stack);
      // Return fallback embedding instead of null
      console.log('🔄 Using fallback simple embedding due to error...');
      try {
        const tokens = natural.WordTokenizer.tokenize(text.toLowerCase());
        return this.simpleEmbedding(tokens);
      } catch (fallbackError) {
        console.error('❌ Even fallback embedding failed:', fallbackError);
        return null;
      }
    }
  }

  simpleEmbedding(tokens) {
    // Simple fallback embedding using term frequency
    const vocab = {};
    tokens.forEach(token => {
      vocab[token] = (vocab[token] || 0) + 1;
    });

    // Create a fixed-size vector
    const embedding = new Array(384).fill(0);
    const vocabKeys = Object.keys(vocab);

    vocabKeys.forEach((term, index) => {
      const hash = this.hashCode(term);
      const idx = Math.abs(hash) % embedding.length;
      embedding[idx] = vocab[term] / tokens.length;
    });

    return embedding;
  }

  hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash;
  }

  async addDocument(docData) {
    try {
      console.log('🔄 Starting addDocument process...');
      console.log('📄 Document data:', {
        title: docData.title,
        category: docData.category,
        type: docData.type,
        contentLength: docData.content ? docData.content.length : 0,
        summaryLength: docData.summary ? docData.summary.length : 0
      });
      
      console.log('🔢 Generating embedding...');
      const embedding = await this.generateEmbedding(docData.content + ' ' + docData.summary);
      console.log('✅ Embedding generated, length:', embedding ? embedding.length : 'null');

      console.log('📝 Creating LegalDocument instance...');
      const document = new LegalDocument({
        ...docData,
        embedding: embedding
      });

      console.log('💾 Saving document to database...');
      const saved = await document.save();
      console.log('✅ Document added successfully:', saved.title);
      return saved;
    } catch (error) {
      console.error('❌ Error adding document:', error);
      console.error('❌ Error stack:', error.stack);
      throw error;
    }
  }

  async searchDocuments(query, limit = 5) {
    try {
      const queryEmbedding = await this.generateEmbedding(query);

      if (!queryEmbedding) {
        // Fallback to text search
        return await this.textSearch(query, limit);
      }

      const documents = await LegalDocument.find({ isActive: true });

      // Calculate similarity
      const documentsWithScore = documents.map(doc => {
        let similarity = 0;

        if (doc.embedding && doc.embedding.length === queryEmbedding.length) {
          // Calculate cosine similarity
          similarity = this.cosineSimilarity(queryEmbedding, doc.embedding);
        } else {
          // Fallback to text similarity
          similarity = this.textSimilarity(query, doc.content + ' ' + doc.summary);
        }

        return {
          ...doc.toObject(),
          similarity
        };
      });

      // Sort by similarity and return top results
      return documentsWithScore
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, limit);
    } catch (error) {
      console.error('❌ Error searching documents:', error);
      return await this.textSearch(query, limit);
    }
  }

  async textSearch(query, limit = 5) {
    try {
      const queryLower = query.toLowerCase();
      const tokens = natural.WordTokenizer.tokenize(queryLower);

      const documents = await LegalDocument.find({ isActive: true });

      const documentsWithScore = documents.map(doc => {
        const text = (doc.content + ' ' + doc.summary + ' ' + doc.tags.join(' ')).toLowerCase();
        const score = this.textSimilarity(queryLower, text);

        return {
          ...doc.toObject(),
          similarity: score
        };
      });

      return documentsWithScore
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, limit);
    } catch (error) {
      console.error('❌ Error in text search:', error);
      return [];
    }
  }

  cosineSimilarity(vecA, vecB) {
    if (vecA.length !== vecB.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  textSimilarity(query, text) {
    const queryTokens = natural.WordTokenizer.tokenize(query);
    const textTokens = natural.WordTokenizer.tokenize(text);

    const querySet = new Set(queryTokens);
    const textSet = new Set(textTokens);

    const intersection = new Set([...querySet].filter(x => textSet.has(x)));
    const union = new Set([...querySet, ...textSet]);

    return intersection.size / union.size; // Jaccard similarity
  }

  async generateResponse(query, contextDocs = []) {
    try {
      const context = contextDocs.map(doc =>
        `Title: ${doc.title}\nCategory: ${doc.category}\nType: ${doc.type}\nSummary: ${doc.summary}\nContent: ${doc.content}\nMetadata: ${JSON.stringify(doc.metadata || {})}`
      ).join('\n---\n');

      const prompt = `Bạn là trợ lý AI pháp lý của LawMarriage, chuyên gia về luật hôn nhân và gia đình tại Việt Nam.

Dựa vào thông tin tài liệu dưới đây, hãy trả lời câu hỏi của khách hàng một cách chi tiết, chuyên nghiệp và hướng dẫn thực tế.

THÔNG TIN TÀI LIỆU PHÁP LÝ:
${context}

CÂU HỎI CỦA KHÁCH HÀNG: "${query}"

Hãy trả lời theo cấu trúc sau:
1. Trả lời trực tiếp và rõ ràng câu hỏi
2. Cung cấp mẫu đơn/nội dung chi tiết nếu được yêu cầu
3. Liệt kê các bước thực hiện theo thứ tự (nếu có)
4. Nêu rõ hồ sơ, giấy tờ cần chuẩn bị
5. Thông tin chi phí và thời gian dự kiến (nếu có)
6. Lưu ý quan trọng và những điểm cần tránh

Đặc biệt:
- Nếu khách hàng hỏi về "mẫu đơn", hãy cung cấp nội dung mẫu chi tiết có thể điền thông tin
- Nếu hỏi về "quy trình" hoặc "các bước", hãy liệt kê từng bước rõ ràng theo trình tự
- Luôn hướng đến website lawmarriage.vn để hỗ trợ thêm
- Sử dụng ngôn ngữ tự nhiên, không dùng định dạng đậm

Trả lời bằng tiếng Việt, chuyên nghiệp nhưng dễ hiểu, phù hợp với người không chuyên về luật.`;

      const result = await this.model.generateContent(prompt);
      let response = result.response.text();

      // Remove bold formatting for natural conversation
      response = response.replace(/\*\*(.*?)\*\*/g, '$1');

      // Update download count for referenced documents
      for (const doc of contextDocs) {
        await LegalDocument.findByIdAndUpdate(doc._id, { $inc: { downloadCount: 1 } });
      }

      return {
        success: true,
        response: response,
        sources: contextDocs.map(doc => ({
          title: doc.title,
          category: doc.category,
          fileUrl: doc.fileUrl,
          fileName: doc.fileName
        }))
      };
    } catch (error) {
      console.error('❌ Error generating response:', error);
      throw error;
    }
  }

  async processQuery(query) {
    try {
      console.log('🔍 Processing query:', query);

      // Step 1: Search for relevant documents
      const relevantDocs = await this.searchDocuments(query, 3);
      console.log('📚 Found', relevantDocs.length, 'relevant documents');

      // Step 2: Generate response using AI
      const response = await this.generateResponse(query, relevantDocs);
      console.log('✅ Response generated successfully');

      return response;
    } catch (error) {
      console.error('❌ Error processing query:', error);
      throw error;
    }
  }
}

module.exports = new RAGService();