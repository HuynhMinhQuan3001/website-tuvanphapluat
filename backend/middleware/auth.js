const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    console.log('\n=== Auth Middleware START ===');
    console.log('Method:', req.method);
    console.log('URL:', req.originalUrl);
    console.log('Headers:', {
      authorization: req.headers.authorization ? 'Present' : 'Missing',
      'content-type': req.headers['content-type'],
      'content-length': req.headers['content-length']
    });
    console.log('Body present:', !!req.body);
    console.log('Files present:', !!req.files);

    // Check for token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('No valid authorization header');
      req.isAuthenticated = false;
      req.userId = null;
      req.username = null;
      console.log('=== Auth Middleware END (No Token) ===');
      return next();
    }

    const token = authHeader.split(' ')[1];
    console.log('Token found:', token.substring(0, 10) + '...');

    // Verify token
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET missing in environment');
      req.isAuthenticated = false;
      req.userId = null;
      req.username = null;
      console.log('=== Auth Middleware END (No JWT_SECRET) ===');
      return next();
    }

    try {
      console.log('Starting JWT verification...');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('Token verified successfully');
      
      if (!decoded || !decoded.userId) {
        console.error('Invalid token payload:', decoded);
        req.isAuthenticated = false;
        req.userId = null;
        req.username = null;
        console.log('=== Auth Middleware END (Invalid Payload) ===');
        return next();
      }
      
      console.log('Decoded payload:', {
        userId: decoded.userId,
        exp: decoded.exp ? new Date(decoded.exp * 1000).toISOString() : 'N/A'
      });
      
      req.userId = decoded.userId;
      req.username = decoded.userId; // Add username for compatibility
      req.isAuthenticated = true;
      console.log('User authenticated successfully:', req.userId);
      console.log('=== Auth Middleware END (Success) ===');
    } catch (jwtError) {
      console.error('Token verification failed:', jwtError.message);
      req.isAuthenticated = false;
      req.userId = null;
      req.username = null;
      console.log('=== Auth Middleware END (JWT Error) ===');
      return next();
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    req.isAuthenticated = false;
    req.userId = null;
    req.username = null;
    console.log('=== Auth Middleware END (Error) ===');
    next();
  }
};

module.exports = authMiddleware;