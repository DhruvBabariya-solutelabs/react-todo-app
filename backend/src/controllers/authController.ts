import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { User, RefreshToken } from '../models/index.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { 
  generateAccessToken, 
  generateRefreshToken, 
  getRefreshTokenExpiration,
  verifyAccessToken 
} from '../utils/jwt.js';
import { SignupBody, LoginBody } from '../types/index.js';

export const signup = async (req: Request<{}, {}, SignupBody>, res: Response): Promise<void> => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ username }, { email }]
      }
    });

    if (existingUser) {
      res.status(400).json({ 
        error: existingUser.username === username 
          ? 'Username already exists' 
          : 'Email already exists' 
      });
      return;
    }

    // Hash password
    const password_hash = await hashPassword(password);

    // Create user
    const user = await User.create({
      username,
      email,
      password_hash
    });

    // Generate tokens
    const accessToken = generateAccessToken({
      id: user.id,
      username: user.username,
      email: user.email
    });
    
    const refreshToken = generateRefreshToken();
    
    // Store refresh token in database
    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      expiresAt: getRefreshTokenExpiration()
    });

    res.status(201).json({
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error: any) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Error creating user' });
  }
};

export const login = async (req: Request<{}, {}, LoginBody>, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    // Find user by username
    const user = await User.findOne({ where: { username } });

    if (!user) {
      res.status(401).json({ error: 'Invalid username or password' });
      return;
    }

    // Verify password
    const isValidPassword = await comparePassword(password, user.password_hash);

    if (!isValidPassword) {
      res.status(401).json({ error: 'Invalid username or password' });
      return;
    }

    // Generate tokens
    const accessToken = generateAccessToken({
      id: user.id,
      username: user.username,
      email: user.email
    });
    
    const refreshToken = generateRefreshToken();
    
    // Delete old refresh tokens for this user
    await RefreshToken.destroy({ where: { userId: user.id } });
    
    // Store new refresh token in database
    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      expiresAt: getRefreshTokenExpiration()
    });

    res.json({
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Error logging in' });
  }
};

export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(401).json({ error: 'Refresh token required' });
      return;
    }

    // Find refresh token in database
    const storedToken = await RefreshToken.findOne({ 
      where: { token: refreshToken }
    });

    if (!storedToken) {
      res.status(403).json({ error: 'Invalid refresh token' });
      return;
    }

    // Check if token has expired
    if (new Date() > storedToken.expiresAt) {
      // Delete expired token
      await RefreshToken.destroy({ where: { id: storedToken.id } });
      res.status(403).json({ error: 'Refresh token expired' });
      return;
    }

    // Get user
    const user = await User.findByPk(storedToken.userId);
    
    if (!user) {
      res.status(403).json({ error: 'User not found' });
      return;
    }

    // Generate new access token
    const accessToken = generateAccessToken({
      id: user.id,
      username: user.username,
      email: user.email
    });

    // Optionally: Generate new refresh token and rotate
    const newRefreshToken = generateRefreshToken();
    
    // Update refresh token in database
    await RefreshToken.update(
      {
        token: newRefreshToken,
        expiresAt: getRefreshTokenExpiration()
      },
      { where: { id: storedToken.id } }
    );

    res.json({
      accessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ error: 'Error refreshing token' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (refreshToken) {
      // Delete refresh token from database
      await RefreshToken.destroy({ where: { token: refreshToken } });
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Error logging out' });
  }
};
