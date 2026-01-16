const mongoose = require('mongoose');

const legalDocumentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['don-khoi-kien', 'quy-trinh', 'ho-so', 'thu-tuc', 'mau-don', 'huong-dan', 'don-to-cao'],
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['ly-hon', 'honnhan', 'tai-san', 'quyen-con', 'thu-hai', 'dan-su', 'marriage', 'family', 'civil', 'labor'],
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  summary: {
    type: String,
    required: true
  },
  fileUrl: {
    type: String,
    default: null
  },
  fileName: {
    type: String,
    default: null
  },
  tags: [{
    type: String,
    trim: true
  }],
  embedding: {
    type: [Number],
    default: null
  },
  metadata: {
    steps: [{
      step: Number,
      title: String,
      description: String,
      documents: [String],
      timeline: String
    }],
    requirements: [String],
    fees: {
      court: Number,
      lawyer: Number,
      other: Number
    },
    timeline: String,
    jurisdiction: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

legalDocumentSchema.index({ category: 1, type: 1 });
legalDocumentSchema.index({ tags: 1 });
legalDocumentSchema.index({ isActive: 1 });

module.exports = mongoose.model('LegalDocument', legalDocumentSchema);