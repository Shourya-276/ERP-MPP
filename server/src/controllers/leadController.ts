/**
 * @file leadController.ts
 * @description HTTP handlers for lead creation, search, lookup, revisit/waitlist updates,
 * sales executive assignment, and customer feedback.
 */
import { Request, Response } from 'express';
import { LeadService } from '../services/leadService';
import { AuthenticatedRequest, getErrorCode, getErrorMessage } from '../utils/errorUtils';

export const createLead = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const lead = await LeadService.createLead(req.body, req.user);
        res.status(201).json({
            message: 'Lead created successfully',
            lead
        });
    } catch (error: unknown) {
        console.error('Create lead error:', error);

        // Detect Prisma / database connectivity errors and return 503 so the
        // frontend can fall back to the offline queue instead of showing a
        // hard failure.
        const msg = getErrorMessage(error, '');
        const errorName = error instanceof Error ? error.constructor?.name : '';
        const isDbConnError =
            errorName === 'PrismaClientInitializationError' ||
            errorName === 'PrismaClientKnownRequestError' ||
            msg.includes("Can't reach database") ||
            msg.includes('connection pool') ||
            msg.includes('Timed out') ||
            msg.includes('database server') ||
            msg.includes('ECONNREFUSED') ||
            msg.includes('ETIMEDOUT');

        if (isDbConnError) {
            res.status(503).json({ error: msg || 'Database temporarily unavailable' });
        } else {
            res.status(400).json({ error: msg || 'Failed to create lead' });
        }
    }
};

export const getLeadByFriendlyId = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const lead = await LeadService.getLeadByFriendlyId(friendlyId as string);
        res.json(lead);
    } catch (error: unknown) {
        res.status(404).json({ error: getErrorMessage(error, 'Lead not found') });
    }
};

export const updateToRevisit = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const lead = await LeadService.updateToRevisit(friendlyId as string);
        res.json({
            message: 'Lead updated to Revisit status',
            lead
        });
    } catch (error: unknown) {
        console.error('Revisit update error:', error);
        const msg = getErrorMessage(error, 'Failed to update lead to Revisit status');
        const status = msg === 'Lead ID not found' ? 404 : 400;
        res.status(status).json({ error: msg });
    }
};

export const getRecentLeads = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const leads = await LeadService.getRecentLeads(20, req.user);
        res.json(leads);
    } catch (error: unknown) {
        console.error('Fetch recent leads error:', error);
        res.status(500).json({ error: 'Failed to fetch leads' });
    }
};

export const lookupLead = async (req: Request, res: Response) => {
    const { name, phone4 } = req.query;
    if (!name || !phone4) {
        res.status(400).json({ error: 'name and phone4 query params are required' });
        return;
    }
    try {
        const result = await LeadService.lookupByNameAndPhone4(
            name as string,
            phone4 as string
        );
        res.json({ found: !!result, lead: result || null });
    } catch (error: unknown) {
        console.error('Lookup lead error:', error);
        res.status(500).json({ error: 'Failed to lookup lead' });
    }
};


export const getReceptionistStats = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const stats = await LeadService.getReceptionistStats(req.user);
        res.json(stats);
    } catch (error: unknown) {
        console.error('Fetch stats error:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
};

export const searchLeads = async (req: Request, res: Response) => {
    const { query } = req.params;
    try {
        const leads = await LeadService.searchLeads(query as string);
        res.json(leads);
    } catch (error: unknown) {
        console.error('Search leads error:', error);
        res.status(500).json({ error: 'Failed to search leads' });
    }
};

export const saveFeedback = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const feedback = await LeadService.saveFeedback(friendlyId as string, req.body);
        res.status(201).json({
            message: 'Feedback saved successfully',
            feedback
        });
    } catch (error: unknown) {
        console.error('Save feedback error:', error);
        const msg = getErrorMessage(error, 'Failed to save feedback');
        const status = msg === 'Lead ID not found' ? 404 : 400;
        res.status(status).json({ error: msg });
    }
};

export const updateLead = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const lead = await LeadService.updateLead(friendlyId as string, req.body);
        res.json({
            message: 'Lead updated successfully',
            lead
        });
    } catch (error: unknown) {
        console.error('Update lead error:', error);
        const msg = getErrorMessage(error, 'Failed to update lead');
        if (msg === 'Lead ID not found' || msg === 'Lead not found') {
            return res.status(404).json({ error: 'Lead ID not found' });
        }
        if (getErrorCode(error) === 'P2002' || msg.includes('Unique constraint')) {
            return res.status(400).json({ error: 'A lead with this phone number already exists' });
        }
        res.status(400).json({ error: msg });
    }
};

export const getSalesExecutives = async (req: Request, res: Response) => {
    try {
        const executives = await LeadService.getSalesExecutives();
        res.json(executives);
    } catch (error: unknown) {
        console.error('Fetch sales executives error:', error);
        res.status(500).json({ error: 'Failed to fetch sales executives' });
    }
};

export const assignLead = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    const { salesExecutiveId } = req.body;

    if (!salesExecutiveId || isNaN(Number(salesExecutiveId))) {
        res.status(400).json({ error: 'salesExecutiveId is required and must be a number' });
        return;
    }

    try {
        const lead = await LeadService.assignLead(friendlyId as string, Number(salesExecutiveId));
        res.json({ message: 'Lead assigned successfully', lead });
    } catch (error: unknown) {
        console.error('Assign lead error:', error);
        const msg = getErrorMessage(error, 'Failed to assign lead');
        const status = msg === 'Lead not found' || msg === 'Sales executive not found' ? 404 : 400;
        res.status(status).json({ error: msg });
    }
};

export const moveToWaitlist = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const lead = await LeadService.moveToWaitlist(friendlyId as string);
        res.json({ message: 'Lead moved to waitlist successfully', lead });
    } catch (error: unknown) {
        console.error('Move to waitlist error:', error);
        const msg = getErrorMessage(error, 'Failed to move lead to waitlist');
        const status = msg === 'Lead ID not found' || msg === 'Lead not found' ? 404 : 400;
        res.status(status).json({ error: msg });
    }
};


