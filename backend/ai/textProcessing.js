const natural = require('natural');
const fs = require('fs');
const path = require('path');
const { pipeline } = require('@xenova/transformers');
const Faiss = require('faiss-node');

// Khởi tạo tokenizer
const tokenizer = new natural.WordTokenizer();

// Khởi tạo model
let model = null;
async function getModel() {
    if (!model) {
        model = await pipeline('feature-extraction', 'Xenova/paraphrase-multilingual-MiniLM-L12-v2', {
            quantized: true  // Nhẹ hơn, giảm memory
        });
    }
    return model;
}

// Hàm chia văn bản thành chunks
function createTextChunks(text, chunkSize = 1000, overlap = 200) {
    const words = tokenizer.tokenize(text);
    const chunks = [];
    for (let i = 0; i < words.length; i += (chunkSize - overlap)) {
        const chunk = words.slice(i, i + chunkSize).join(' ');
        chunks.push(chunk);
    }
    return chunks;
}

// Hàm tạo embeddings
async function createEmbeddings(chunks) {
    const model = await getModel();
    const embeddings = [];
    for (const chunk of chunks) {
        const output = await model(chunk, { pooling: 'mean', normalize: true });
        embeddings.push(Array.from(output.data));
    }
    return embeddings;
}

// Hàm lưu vector database
function saveToVectorDB(embeddings, metadata) {
    const dimension = embeddings[0].length;
    const db = new Faiss.IndexFlatL2(dimension);
    const dbPath = path.join(__dirname, 'vectordb');
    if (!fs.existsSync(dbPath)) {
        fs.mkdirSync(dbPath, { recursive: true });
    }
    db.add(embeddings);
    const indexPath = path.join(dbPath, 'faiss.index');
    db.write(indexPath);
    const metadataPath = path.join(dbPath, 'metadata.json');
    fs.writeFileSync(metadataPath, JSON.stringify(metadata));
    return { success: true, message: 'Vector database created successfully' };
}

// Hàm tìm kiếm trong vector database
async function searchVectorDB(query, topK = 5) {
    const model = await getModel();
    const queryEmbedding = await model(query, { pooling: 'mean', normalize: true });
    const dimension = queryEmbedding.data.length;
    const db = new Faiss.IndexFlatL2(dimension);
    const indexPath = path.join(__dirname, 'vectordb', 'faiss.index');
    if (!fs.existsSync(indexPath)) {
        return [{ text: 'No index found', distance: 0, metadata: {} }];
    }
    db.read(indexPath);
    const { distances, labels } = db.search([Array.from(queryEmbedding.data)], topK);
    const metadataPath = path.join(__dirname, 'vectordb', 'metadata.json');
    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
    return labels[0].map((label, i) => ({
        text: metadata[label].text,
        distance: distances[0][i],
        metadata: metadata[label]
    }));
}

module.exports = {
    createTextChunks,
    createEmbeddings,
    saveToVectorDB,
    searchVectorDB
};