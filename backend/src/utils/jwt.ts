import jwt, { SignOptions } from 'jsonwebtoken';
import crypto from 'crypto';
import { AuthUser } from '../types/index.js';

const JWT_SECRET: string = process.env.JWT_SECRET || 'your-secret-key-here';
const JWT_ACCESS_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRES_IN || '30m';
const JWT_REFRESH_SECRET: string = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key-here';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

// Generate access token (short-lived)
export const generateAccessToken = (user: AuthUser): string => {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      email: user.email
    },
    JWT_SECRET,
    { expiresIn: JWT_ACCESS_EXPIRES_IN } as SignOptions
  );
};

// Generate refresh token (long-lived)
export const generateRefreshToken = (): string => {
  return crypto.randomBytes(64).toString('hex');
};

// Get refresh token expiration date
export const getRefreshTokenExpiration = (): Date => {
  const expiresIn = JWT_REFRESH_EXPIRES_IN;
  const days = parseInt(expiresIn.replace('d', ''));
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + days);
  return expirationDate;
};

// Verify access token
export const verifyAccessToken = (token: string): AuthUser => {
  return jwt.verify(token, JWT_SECRET) as AuthUser;
};

// Verify refresh token (just check if it exists and hasn't expired - DB check needed)
export const verifyRefreshToken = (token: string): boolean => {
  // Basic validation - actual verification happens in DB
  return token && token.length === 128; // hex string of 64 bytes
};

// Legacy support - keep for backward compatibility
export const generateToken = generateAccessToken;
export const verifyToken = verifyAccessToken;
