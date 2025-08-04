import dotenv from 'dotenv';

dotenv.config();

// Temporary mock authentication middleware until Clerk is properly configured
export const requireAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access token required' 
      });
    }

    // For now, accept any token (mock authentication)
    // TODO: Implement proper Clerk authentication
    req.user = {
      id: 'mock-user-id',
      email: 'doctor@healos.com',
      firstName: 'Dr. Sarah',
      lastName: 'Johnson',
      role: 'doctor',
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication failed' 
    });
  }
};

// Role-based middleware
export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Authentication required' 
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: 'Insufficient permissions' 
      });
    }

    next();
  };
};

// Specific role middleware
export const requireDoctor = requireRole(['doctor', 'admin']);
export const requirePatient = requireRole(['patient']);
export const requireAdmin = requireRole(['admin']);
export const requireDoctorOrAdmin = requireRole(['doctor', 'admin']);

// Optional auth middleware (doesn't fail if no token)
export const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return next();
    }

    // For now, accept any token (mock authentication)
    req.user = {
      id: 'mock-user-id',
      email: 'doctor@healos.com',
      firstName: 'Dr. Sarah',
      lastName: 'Johnson',
      role: 'doctor',
    };

    next();
  } catch (error) {
    // Don't fail on optional auth errors
    next();
  }
}; 