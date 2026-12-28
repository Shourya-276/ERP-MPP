/**
 * @file authController.ts
 * @description Authentication handlers for login, signup, and logout with DB + in-memory fallback.
 */
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import prisma from '../config/prisma';

// Fallback in-memory user store for when DB is offline or unreachable
interface FallbackUser {
    email: string;
    name: string;
    phone?: string;
    password: string; // Plain or bcrypt hash
    role: string;
    gender?: 'male' | 'female';
}

const DEFAULT_USERS: FallbackUser[] = [
    {
        email: 'recep@gmail.com',
        name: 'Sara',
        password: '1234',
        role: 'RECEPTIONIST',
        gender: 'female',
    },
    {
        email: 'sales@gmail.com',
        name: 'Priya',
        password: '1234',
        role: 'SALES_EXECUTIVE',
        gender: 'female',
    },
    {
        email: 'recep2@gmail.com',
        name: 'Sara Ipad',
        password: '1234',
        role: 'RECEPTIONIST_2',
        gender: 'female',
    },
    {
        email: 'test@gmail.com',
        name: 'System Admin',
        password: '1234',
        role: 'ADMIN',
        gender: 'male',
    },
    {
        email: 'op@gmail.com',
        name: 'Operations',
        password: '1234',
        role: 'OPERATIONS',
        gender: 'female',
    },
    {
        email: 'presales@gmail.com',
        name: 'Pre Sales',
        password: '1234',
        role: 'PRESALES',
        gender: 'female',
    },
    {
        email: 'tl@gmail.com',
        name: 'Sara',
        password: '1234',
        role: 'TEAM_LEADER',
        gender: 'female',
    }
];

// In-memory array of users signed up during runtime
const memoryUsers: FallbackUser[] = [...DEFAULT_USERS];

const VALID_ROLES = ['SALES_EXECUTIVE', 'RECEPTIONIST', 'RECEPTIONIST_2', 'ADMIN', 'OPERATIONS', 'PRESALES', 'TEAM_LEADER'];

const sanitizeRole = (role?: string): Role => {
    if (role && VALID_ROLES.includes(role)) {
        return role as Role;
    }
    return 'SALES_EXECUTIVE' as Role;
};

const verifyPassword = async (inputPassword: string, storedPassword: string): Promise<boolean> => {
    if (inputPassword === storedPassword) return true;
    try {
        return await bcrypt.compare(inputPassword, storedPassword);
    } catch {
        return false;
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (process.env.DATABASE_URL) {
        try {
            // 1. Try DB lookup first when DATABASE_URL is configured
            const user = await prisma.user.findUnique({
                where: { email: normalizedEmail },
            });

            if (user) {
                const isMatch = await verifyPassword(password, user.password);
                if (!isMatch) {
                    return res.status(401).json({ error: 'Invalid credentials' });
                }

                const token = jwt.sign(
                    { userId: user.id, role: user.role, email: user.email },
                    process.env.JWT_SECRET || 'fallback_secret',
                    { expiresIn: '1d' }
                );

                res.cookie('token', token, {
                    httpOnly: true,
                    secure: false,
                    sameSite: 'lax',
                    maxAge: 24 * 60 * 60 * 1000
                });

                return res.json({
                    user: {
                        email: user.email,
                        name: user.name,
                        role: user.role,
                    },
                });
            }
        } catch (dbError) {
            console.warn('[Auth Controller] Database unreachable, falling back to local memory store:', (dbError as Error).message);
        }
    }

    // 2. Fallback to memoryUsers if DB didn't find or threw error
    const memUser = memoryUsers.find(u => u.email.toLowerCase() === normalizedEmail);
    if (!memUser) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await verifyPassword(password, memUser.password);
    if (!isMatch) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
        { role: memUser.role, email: memUser.email },
        process.env.JWT_SECRET || 'fallback_secret',
        { expiresIn: '1d' }
    );

    res.cookie('token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    });

    return res.json({
        user: {
            email: memUser.email,
            name: memUser.name,
            role: memUser.role,
            gender: memUser.gender,
        },
    });
};

export const signup = async (req: Request, res: Response) => {
    const { fullName, email, mobile, password, role } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const displayName = fullName?.trim() || normalizedEmail.split('@')[0];
    const safeRole = sanitizeRole(role);

    // Check memory users first
    const existingMemUser = memoryUsers.find(u => u.email.toLowerCase() === normalizedEmail);
    if (existingMemUser) {
        return res.status(400).json({ error: 'User with this email already exists' });
    }

    let hashedPassword = password;
    try {
        hashedPassword = await bcrypt.hash(password, 10);
    } catch (e) {
        console.error('Password hash error:', e);
    }

    let dbSavedUser = null;
    if (process.env.DATABASE_URL) {
        try {
            const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
            if (existingUser) {
                return res.status(400).json({ error: 'User with this email already exists' });
            }

            dbSavedUser = await prisma.user.create({
                data: {
                    name: displayName,
                    email: normalizedEmail,
                    phone: mobile || null,
                    password: hashedPassword,
                    role: safeRole,
                },
            });
        } catch (dbError) {
            console.warn('[Auth Controller] Database error on signup, saving to memory fallback:', (dbError as Error).message);
        }
    }

    // Always keep memoryUsers synchronized
    const newFallbackUser: FallbackUser = {
        name: displayName,
        email: normalizedEmail,
        phone: mobile,
        password: hashedPassword,
        role: safeRole,
    };
    memoryUsers.push(newFallbackUser);

    const savedUser = dbSavedUser || newFallbackUser;

    return res.status(201).json({
        message: 'User created successfully',
        user: {
            email: savedUser.email,
            name: savedUser.name,
            role: savedUser.role,
        },
    });
};

export const logout = (req: Request, res: Response) => {
    res.clearCookie('token');
    res.json({ message: 'Logged out successfully' });
};

