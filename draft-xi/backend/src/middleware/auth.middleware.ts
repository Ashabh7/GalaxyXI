import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { findUserById } from '../repositories/auth.repository.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: number;
  };
}

export async function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is required.',
      });
    }

    const token = authHeader.split(' ')[1];
    const jwtSecret = process.env.JWT_SECRET;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.',
      });
    }

    if (!jwtSecret) {
      console.error('JWT_SECRET is missing.');

      return res.status(500).json({
        success: false,
        message: 'Authentication service is not configured.',
      });
    }

    const decoded = jwt.verify(token, jwtSecret, {
      algorithms: ['HS256'],
    });

    if (
      typeof decoded === 'string' ||
      !Number.isInteger(decoded.userId) ||
      decoded.userId <= 0
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.',
      });
    }

    const user = await findUserById(decoded.userId as number);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User account no longer exists.',
      });
    }

    req.user = {
      userId: user.id,
    };

    return next();

  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.',
      });
    }

    console.error('Authentication failed:', error);

    return res.status(500).json({
      success: false,
      message: 'Authentication could not be completed.',
    });
  }
}