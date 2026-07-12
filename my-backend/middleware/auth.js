import jwt from 'jsonwebtoken';

export const authMiddleware = (req) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7, authHeader.length);
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey');
      return { user: decoded };
    } catch (err) {
      // In GraphQL, we pass an empty user or let resolvers handle authentication checks
      return { user: null };
    }
  }
  return { user: null };
};

export const checkAuth = (context) => {
  if (!context.user) throw new Error('Authentication required');
};

export const checkRole = (context, allowedRoles) => {
  checkAuth(context);
  if (!allowedRoles.includes(context.user.role)) {
    throw new Error('Unauthorized access');
  }
};