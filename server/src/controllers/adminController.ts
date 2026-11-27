/**
 * @file adminController.ts
 * @description HTTP handlers for admin authentication, lead inspection, and bulk cleanup actions.
 */
import { Request, Response } from 'express';
import { AdminService } from '../services/adminService';
import jwt from 'jsonwebtoken';
import { getErrorMessage } from '../utils/errorUtils';

// Hardcoded admin credentials as per requirement
const ADMIN_EMAIL = 'test@gmail.com';
const ADMIN_PASSWORD = '1234';
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Generate JWT for the admin session
        const token = jwt.sign(
            { role: 'ADMIN', email: ADMIN_EMAIL },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Set HttpOnly Cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: false, // Set to false for HTTP deployment; change to true for HTTPS
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        return res.json({
            success: true,
            message: 'Admin login successful',
            user: {
                email: ADMIN_EMAIL,
                role: 'ADMIN',
                name: 'System Admin'
            }
        });
    }

    return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials'
    });
};

export const getAllLeads = async (req: Request, res: Response) => {
    try {
        const leads = await AdminService.getAllLeads();
        res.json(leads);
    } catch (error: unknown) {
        console.error('Admin Fetch Leads Error:', error);
        res.status(500).json({ error: 'Failed to fetch leads' });
    }
};

export const getLeadDetails = async (req: Request, res: Response) => {
    try {
        const { friendlyId } = req.params;
        const lead = await AdminService.getLeadDetails(friendlyId as string);
        res.json(lead);
    } catch (error: unknown) {
        console.error('Admin Fetch Lead Details Error:', error);
        res.status(404).json({ error: getErrorMessage(error, 'Lead not found') });
    }
};

export const deleteLead = async (req: Request, res: Response) => {
    try {
        const { friendlyId } = req.params;
        await AdminService.deleteLead(friendlyId as string);
        res.json({ message: 'Lead deleted successfully' });
    } catch (error: unknown) {
        console.error('Admin Delete Lead Error:', error);
        res.status(500).json({ error: getErrorMessage(error, 'Failed to delete lead') });
    }
};

export const deleteAllLeads = async (req: Request, res: Response) => {
    try {
        await AdminService.deleteAllLeads();
        res.json({ message: 'All leads deleted successfully' });
    } catch (error: unknown) {
        console.error('Admin Delete All Leads Error:', error);
        res.status(500).json({ error: getErrorMessage(error, 'Failed to delete all leads') });
    }
};

export const deleteAllCPs = async (req: Request, res: Response) => {
    try {
        await AdminService.deleteAllCPs();
        res.json({ message: 'All Channel Partners deleted successfully' });
    } catch (error: unknown) {
        console.error('Admin Delete All CPs Error:', error);
        res.status(500).json({ error: getErrorMessage(error, 'Failed to delete all Channel Partners') });
    }
};
