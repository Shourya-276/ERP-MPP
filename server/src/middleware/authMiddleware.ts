/**
 * @file authMiddleware.ts
 * @description JWT authentication and role-based authorization middleware.
 * Reads tokens from HttpOnly cookies first, falling back to Bearer Authorization headers.
 */
import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest, AuthUser } from '../utils/errorUtils';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

/**
 * Requires a valid JWT token; attaches the decoded user to `req.user` or returns 401.
 */
export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    // Check for token in cookies first, then in Authorization header
    const token = req.cookies.token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null);

    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as AuthUser;
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ error: 'Invalid or expired token.' });
    }
};

/**
 * Attaches `req.user` when a valid JWT is present, without blocking unauthenticated requests.
 */
export const optionalAuthMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const token = req.cookies.token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.split(' ')[1] : null);

    if (token) {
        try {
            const decoded = jwt.verify(token, JWT_SECRET) as AuthUser;
            req.user = decoded;
        } catch {
            // Ignore invalid/expired token in optional authentication
        }
    }
    next();
};

/**
 * Restricts route access to users with the `ADMIN` role; must run after `authMiddleware`.
 */
export const adminOnly = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user || user.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Forbidden. Admin access only.' });
    }
    next();
};
