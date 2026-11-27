/**
 * @file cpController.ts
 * @description HTTP handlers for Channel Partner registration and listing.
 */
import { Request, Response } from 'express';
import { ChannelPartnerService } from '../services/cpService';
import { getErrorMessage } from '../utils/errorUtils';

/** Register a new Channel Partner. */
export const createCP = async (req: Request, res: Response) => {
    try {
        const cp = await ChannelPartnerService.createCP(req.body);
        res.status(201).json({
            message: 'Channel Partner registered successfully',
            cp
        });
    } catch (error: unknown) {
        console.error('Create CP error:', error);
        res.status(400).json({ error: getErrorMessage(error, 'Failed to register Channel Partner') });
    }
};

/** Fetch all registered Channel Partners ordered by newest first. */
export const getAllCPs = async (req: Request, res: Response) => {
    try {
        const cps = await ChannelPartnerService.getAllCPs();
        res.json(cps);
    } catch {
        res.status(500).json({ error: 'Failed to fetch Channel Partners' });
    }
};
