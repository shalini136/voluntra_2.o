import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'voluntra_secret_jwt_key_2026_secure';
const JWT_EXPIRES_IN = '7d';

export const generateToken = (user, role) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      name: user.name || user.contactPerson || user.organizationName,
      role: role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};
