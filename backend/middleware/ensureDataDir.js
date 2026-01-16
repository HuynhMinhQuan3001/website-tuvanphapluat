const fs = require('fs').promises;
const path = require('path');

async function ensureDataDir(req, res, next) {
    try {
        const dataDir = path.join(__dirname, '../data');
        await fs.mkdir(dataDir, { recursive: true });
        next();
    } catch (error) {
        console.error('Error ensuring data directory:', error);
        next(error);
    }
}

module.exports = ensureDataDir;