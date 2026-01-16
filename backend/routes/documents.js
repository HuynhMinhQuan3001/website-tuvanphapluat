const express = require('express');
const router = express.Router();
const LegalDocument = require('../models/LegalDocument');
const ragService = require('../services/ragService');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const documentTypeLabels = {
  marriage: "Ly hôn & Tài sản hôn nhân",
  family: "Cấp dưỡng & Quyền nuôi con",
  civil: "Tranh chấp hợp đồng dân sự",
  labor: "Khiếu nại lao động"
};

// Apply JSON parser middleware for this specific route
router.use('/complaint', express.json({ limit: '50mb' }));

// Apply auth middleware
router.use(authMiddleware);

// Add debug middleware after auth to check if request continues
router.use((req, res, next) => {
  if (req.path.includes('/complaint')) {
    console.log('=== AFTER AUTH MIDDLEWARE ===');
    console.log('Path:', req.path);
    console.log('Method:', req.method);
    console.log('Will continue to route handler');
  }
  next();
});

// Debug middleware to log all requests to this router
router.use((req, res, next) => {
  console.log('=== Documents Router Debug ===');
  console.log('Method:', req.method);
  console.log('Path:', req.path);
  console.log('Original URL:', req.originalUrl);
  console.log('Headers:', req.headers);
  console.log('Body keys:', req.body ? Object.keys(req.body) : 'No body');
  console.log('Files:', req.files ? req.files.length : 'No files');
  console.log('=============================');
  next();
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Ensure uploads directory exists
    const fs = require('fs');
    const dir = 'uploads/documents/';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    fieldSize: 10 * 1024 * 1024, // 10MB for form fields
    files: 5 // Maximum 5 files
  },
  fileFilter: function (req, file, cb) {
    console.log('Multer file filter:', file.originalname);
    const allowedTypes = ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      console.log('File type not allowed:', ext);
      cb(new Error('Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed'));
    }
  }
});

// Add error handling middleware at the router level
router.use((err, req, res, next) => {
  console.error('Documents router error:', err);
  if (err instanceof multer.MulterError) {
    console.error('Multer error:', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File too large. Maximum size is 10MB per file.'
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        error: 'Too many files. Maximum is 5 files.'
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        error: 'Unexpected file field.'
      });
    }
    return res.status(400).json({
      success: false,
      error: 'File upload error: ' + err.message
    });
  }
  next();
});

// Add new legal document (Admin only)
router.post('/', upload.single('file'), async (req, res) => {
  try {
    // Check if user is admin
    if (req.username !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const {
      title,
      category,
      type,
      content,
      summary,
      tags,
      metadata
    } = req.body;

    const fileUrl = req.file ? `/uploads/documents/${req.file.filename}` : null;
    const fileName = req.file ? req.file.originalname : null;

    const docData = {
      title,
      category,
      type,
      content,
      summary,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      fileUrl,
      fileName,
      metadata: metadata ? JSON.parse(metadata) : {}
    };

    const document = await ragService.addDocument(docData);

    res.json({
      success: true,
      message: 'Document added successfully',
      document
    });
  } catch (error) {
    console.error('Add document error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all documents (with pagination and filters)
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      type,
      search
    } = req.query;

    const filter = { isActive: true };

    if (category) filter.category = category;
    if (type) filter.type = type;
    if (search) {
      filter.$text = { $search: search };
    }

    const documents = await LegalDocument.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-embedding'); // Exclude embedding from response

    const total = await LegalDocument.countDocuments(filter);

    res.json({
      success: true,
      documents,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single document
router.get('/:id', async (req, res) => {
  try {
    const document = await LegalDocument.findById(req.params.id)
      .select('-embedding');

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    // Increment download count
    await LegalDocument.findByIdAndUpdate(req.params.id, { $inc: { downloadCount: 1 } });

    res.json({
      success: true,
      document
    });
  } catch (error) {
    console.error('Get document error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update document (Admin only)
router.put('/:id', upload.single('file'), async (req, res) => {
  try {
    if (req.username !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const updateData = { ...req.body };

    if (req.file) {
      updateData.fileUrl = `/uploads/documents/${req.file.filename}`;
      updateData.fileName = req.file.originalname;
    }

    if (updateData.tags) {
      updateData.tags = updateData.tags.split(',').map(tag => tag.trim());
    }

    if (updateData.metadata) {
      updateData.metadata = JSON.parse(updateData.metadata);
    }

    updateData.updatedAt = new Date();

    const document = await LegalDocument.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select('-embedding');

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    // Regenerate embedding if content was updated
    if (updateData.content || updateData.summary) {
      const embedding = await ragService.generateEmbedding(
        document.content + ' ' + document.summary
      );
      await LegalDocument.findByIdAndUpdate(req.params.id, { embedding });
    }

    res.json({
      success: true,
      message: 'Document updated successfully',
      document
    });
  } catch (error) {
    console.error('Update document error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Delete document (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    if (req.username !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const document = await LegalDocument.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    res.json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Delete document error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Bulk upload documents (Admin only)
router.post('/bulk', upload.array('files', 10), async (req, res) => {
  try {
    if (req.username !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const {
      category,
      type,
      summary,
      tags
    } = req.body;

    const results = [];

    for (const file of req.files) {
      try {
        const docData = {
          title: file.originalname.replace(/\.[^/.]+$/, ''), // Remove extension
          category,
          type,
          content: `File: ${file.originalname}`, // Placeholder - would need OCR/PDF parsing
          summary,
          tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
          fileUrl: `/uploads/documents/${file.filename}`,
          fileName: file.originalname
        };

        const document = await ragService.addDocument(docData);
        results.push({ success: true, document });
      } catch (error) {
        results.push({ success: false, file: file.originalname, error: error.message });
      }
    }

    res.json({
      success: true,
      message: `Processed ${results.length} documents`,
      results
    });
  } catch (error) {
    console.error('Bulk upload error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Upload evidence files for complaints
router.post('/upload-evidence', upload.array('files', 5), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded'
      });
    }

    const uploadedFiles = req.files.map(file => ({
      name: file.originalname,
      url: `/uploads/documents/${file.filename}`,
      size: file.size,
      type: file.mimetype
    }));

    res.json({
      success: true,
      message: 'Files uploaded successfully',
      files: uploadedFiles
    });
  } catch (error) {
    console.error('Upload evidence error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Create complaint with evidence - SIMPLIFIED VERSION (without file upload)
router.post('/complaint', async (req, res) => {
  console.log('=== POST /api/documents/complaint START ===');
  console.log('Timestamp:', new Date().toISOString());
  console.log('Request body keys:', Object.keys(req.body));
  console.log('User ID:', req.userId);
  console.log('Username:', req.username);
  console.log('Is authenticated:', req.isAuthenticated);
  console.log('Request method:', req.method);
  console.log('Request URL:', req.originalUrl);
  console.log('Request path:', req.path);
  console.log('Content-Type:', req.headers['content-type']);
  console.log('Headers sent before processing:', res.headersSent);
  
  try {
    console.log('About to call processComplaintRequest...');
    await processComplaintRequest(req, res);
    console.log('processComplaintRequest completed');
  } catch (processError) {
    console.error('Error in processComplaintRequest:', processError);
    console.error('Error stack:', processError.stack);
    console.error('Headers sent when error caught:', res.headersSent);
    if (!res.headersSent) {
      console.log('Sending error response...');
      res.status(500).json({
        success: false,
        error: processError.message || 'Internal server error'
      });
      console.log('Error response sent');
    } else {
      console.log('Headers already sent, cannot send error response');
    }
  }
  
  console.log('=== POST /api/documents/complaint END ===');
});

// Separate function to process complaint after file upload
async function processComplaintRequest(req, res) {
  try {
    console.log('=== PROCESSING COMPLAINT REQUEST START ===');
    console.log('Timestamp:', new Date().toISOString());
    console.log('Request body keys:', Object.keys(req.body));
    console.log('Files count:', req.files ? req.files.length : 0);
    console.log('User ID:', req.userId);
    console.log('Username:', req.username);
    console.log('Is authenticated:', req.isAuthenticated);
    console.log('Headers sent at start:', res.headersSent);
    
    // Check if user is authenticated
    if (!req.isAuthenticated || !req.userId) {
      console.log('User not authenticated, returning 401');
      if (!res.headersSent) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required. Please log in.'
        });
      }
      return;
    }
    
    console.log('User authenticated, starting to process complaint data...');
    
    const {
      documentType,
      complainantName,
      complainantDob,
      complainantIdNumber,
      complainantAddress,
      complainantPhone,
      complainantEmail,
      accusedName,
      accusedAddress,
      accusedPosition,
      accusedOrganization,
      incidentDate,
      incidentLocation,
      complaintContent,
      evidence,
      demands,
      // Additional fields based on document type
      marriageDate,
      divorceReason,
      childrenInfo,
      propertyInfo,
      childName,
      childDob,
      relationshipToChild,
      supportAmount,
      contractNumber,
      contractDate,
      damageAmount,
      companyName,
      jobPosition,
      employmentStartDate,
      employmentEndDate,
      salaryInfo,
      laborViolation
    } = req.body;

    console.log('Validating required fields...');
    
    // Validate required fields
    if (!documentType || !complainantName || !complainantAddress || !accusedName || !complaintContent) {
      console.log('Missing required fields:', {
        documentType: !!documentType,
        complainantName: !!complainantName,
        complainantAddress: !!complainantAddress,
        accusedName: !!accusedName,
        complaintContent: !!complaintContent
      });
      if (!res.headersSent) {
        return res.status(400).json({
          success: false,
          error: 'Vui lòng điền đầy đủ các trường bắt buộc'
        });
      }
      return;
    }

    console.log('Skipping file processing - no files uploaded');
    
    // No files to process
    const evidenceFiles = [];

    console.log('Creating complaint data object...');
    
    // Create a new document record for complaint
    const complaintData = {
      title: `Đơn tố cáo - ${documentTypeLabels[documentType] || documentType}`,
      category: 'don-to-cao',
      type: documentType,
      content: JSON.stringify({
        documentType,
        complainantName,
        complainantDob,
        complainantIdNumber,
        complainantAddress,
        complainantPhone,
        complainantEmail,
        accusedName,
        accusedAddress,
        accusedPosition,
        accusedOrganization,
        incidentDate,
        incidentLocation,
        complaintContent,
        evidence,
        evidenceFiles,
        demands,
        marriageDate,
        divorceReason,
        childrenInfo,
        propertyInfo,
        childName,
        childDob,
        relationshipToChild,
        supportAmount,
        contractNumber,
        contractDate,
        damageAmount,
        companyName,
        jobPosition,
        employmentStartDate,
        employmentEndDate,
        salaryInfo,
        laborViolation
      }),
      summary: `Đơn tố cáo của ${complainantName} đối với ${accusedName}`,
      tags: [documentType, 'to-cao'],
      metadata: {
        submittedBy: req.username || req.userId,
        submittedAt: new Date(),
        evidenceFiles: evidenceFiles.length
      }
    };

    console.log('Creating document without embedding to avoid timeout...');
    
    // Create document without embedding to avoid timeout
    const document = new LegalDocument(complaintData);
    
    console.log('Saving document to database...');
    const saved = await document.save();
    console.log('Document created successfully:', saved._id);
    
    // Generate embedding in background without blocking response
    setImmediate(async () => {
      try {
        console.log('Background embedding generation started for document:', saved._id);
        const embedding = await ragService.generateEmbedding(
          complaintData.content + ' ' + complaintData.summary
        );
        
        if (embedding) {
          await LegalDocument.findByIdAndUpdate(saved._id, { embedding });
          console.log('Background embedding completed for document:', saved._id);
        } else {
          console.log('Background embedding failed, document saved without embedding');
        }
      } catch (error) {
        console.error('Background embedding error:', error);
      }
    });

    const response = {
      success: true,
      message: 'Complaint submitted successfully',
      document: saved,
      evidenceFiles
    };

    console.log('About to send response:', response);
    console.log('Headers sent before response:', res.headersSent);
    if (!res.headersSent) {
      res.json(response);
      console.log('Response sent successfully');
    } else {
      console.log('Headers already sent, cannot send response');
    }
    console.log('=== PROCESSING COMPLAINT REQUEST END (Success) ===');
  } catch (error) {
    console.error('Create complaint error:', error);
    console.error('Error stack:', error.stack);
    console.error('Headers sent when error caught:', res.headersSent);
    
    // Ensure we always send a response
    if (!res.headersSent) {
      console.log('Sending error response...');
      res.status(500).json({
        success: false,
        error: error.message || 'Internal server error'
      });
      console.log('Error response sent');
    } else {
      console.log('Headers already sent when error occurred');
    }
    console.log('=== PROCESSING COMPLAINT REQUEST END (Error) ===');
  }
}

// Get user's complaints
router.get('/my-complaints', async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const filter = {
      category: 'don-to-cao',
      'metadata.submittedBy': req.username
    };

    if (status) {
      filter.status = status;
    }

    const complaints = await LegalDocument.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-embedding');

    const total = await LegalDocument.countDocuments(filter);

    res.json({
      success: true,
      complaints,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get user complaints error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single complaint by ID
router.get('/complaint/:id', async (req, res) => {
  try {
    const complaint = await LegalDocument.findOne({
      _id: req.params.id,
      category: 'don-to-cao',
      'metadata.submittedBy': req.username
    }).select('-embedding');

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found or access denied'
      });
    }

    res.json({
      success: true,
      complaint
    });
  } catch (error) {
    console.error('Get complaint error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update complaint
router.put('/complaint/:id', upload.array('evidenceFiles', 5), async (req, res) => {
  try {
    const existingComplaint = await LegalDocument.findOne({
      _id: req.params.id,
      category: 'don-to-cao',
      'metadata.submittedBy': req.username
    });

    if (!existingComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found or access denied'
      });
    }

    // Process uploaded files
    const evidenceFiles = req.files ? req.files.map(file => ({
      name: file.originalname,
      url: `/uploads/documents/${file.filename}`,
      size: file.size,
      type: file.mimetype
    })) : [];

    // Parse existing content
    let existingContent = {};
    try {
      existingContent = JSON.parse(existingComplaint.content);
    } catch (error) {
      console.error('Error parsing existing content:', error);
    }

    // Update with new data
    const updatedContent = {
      ...existingContent,
      ...req.body,
      evidenceFiles: evidenceFiles.length > 0 ? evidenceFiles : existingContent.evidenceFiles
    };

    const updateData = {
      title: `Đơn tố cáo - ${documentTypeLabels[req.body.documentType] || req.body.documentType}`,
      content: JSON.stringify(updatedContent),
      summary: `Đơn tố cáo của ${req.body.complainantName} đối với ${req.body.accusedName}`,
      updatedAt: new Date(),
      'metadata.lastModifiedBy': req.username,
      'metadata.lastModifiedAt': new Date()
    };

    const updatedComplaint = await LegalDocument.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).select('-embedding');

    res.json({
      success: true,
      message: 'Complaint updated successfully',
      complaint: updatedComplaint,
      evidenceFiles
    });
  } catch (error) {
    console.error('Update complaint error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Delete complaint
router.delete('/complaint/:id', async (req, res) => {
  try {
    const complaint = await LegalDocument.findOne({
      _id: req.params.id,
      category: 'don-to-cao',
      'metadata.submittedBy': req.username
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found or access denied'
      });
    }

    await LegalDocument.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Complaint deleted successfully'
    });
  } catch (error) {
    console.error('Delete complaint error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;