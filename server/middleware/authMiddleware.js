import { verifyToken } from '../config/jwt.js';

export const protect = (requiredRole = null) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Authorization header missing or malformed' });
      }

      const token = authHeader.split(' ')[1];
      const decoded = verifyToken(token);

      if (requiredRole && decoded.role !== requiredRole) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Requires ${requiredRole} role privileges.`
        });
      }

      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
  };
};
