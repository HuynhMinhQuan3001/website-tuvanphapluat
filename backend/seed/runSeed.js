const mongoose = require('mongoose');
require('dotenv').config();
const seedLegalDocuments = require('./legalDocuments');

async function runSeeding() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Run seeding
    await seedLegalDocuments();

    console.log('🎉 Seeding completed successfully!');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('📴 Disconnected from MongoDB');
    process.exit(0);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  runSeeding();
}

module.exports = { runSeeding };