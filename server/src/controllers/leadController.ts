import { Request, Response } from 'express';
import { LeadService } from '../services/leadService';

export const createLead = async (req: Request, res: Response) => {
    try {
        const lead = await LeadService.createLead(req.body, (req as any).user);
        res.status(201).json({
            message: 'Lead created successfully',
            lead
        });
    } catch (error: any) {
        console.error('Create lead error:', error);

        // Detect Prisma / database connectivity errors and return 503 so the
        // frontend can fall back to the offline queue instead of showing a
        // hard failure.
        const msg = error.message || '';
        const isDbConnError =
            error.constructor?.name === 'PrismaClientInitializationError' ||
            error.constructor?.name === 'PrismaClientKnownRequestError' ||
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
    } catch (error: any) {
        res.status(404).json({ error: error.message });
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
    } catch (error: any) {
        console.error('Revisit update error:', error);
        const status = error.message === 'Lead ID not found' ? 404 : 400;
        res.status(status).json({ error: error.message });
    }
};

export const getRecentLeads = async (req: Request, res: Response) => {
    try {
        const leads = await LeadService.getRecentLeads(20, (req as any).user);
        res.json(leads);
    } catch (error: any) {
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
    } catch (error: any) {
        console.error('Lookup lead error:', error);
        res.status(500).json({ error: 'Failed to lookup lead' });
    }
};


export const getReceptionistStats = async (req: Request, res: Response) => {
    try {
        const stats = await LeadService.getReceptionistStats((req as any).user);
        res.json(stats);
    } catch (error: any) {
        console.error('Fetch stats error:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
};

export const searchLeads = async (req: Request, res: Response) => {
    const { query } = req.params;
    try {
        const leads = await LeadService.searchLeads(query as string);
        res.json(leads);
    } catch (error: any) {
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
    } catch (error: any) {
        console.error('Save feedback error:', error);
        const status = error.message === 'Lead ID not found' ? 404 : 400;
        res.status(status).json({ error: error.message || 'Failed to save feedback' });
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
    } catch (error: any) {
        console.error('Update lead error:', error);
        if (error.message === 'Lead ID not found' || error.message === 'Lead not found') {
            return res.status(404).json({ error: 'Lead ID not found' });
        }
        if (error.code === 'P2002' || error.message?.includes('Unique constraint')) {
            return res.status(400).json({ error: 'A lead with this phone number already exists' });
        }
        res.status(400).json({ error: error.message || 'Failed to update lead' });
    }
};

export const getSalesExecutives = async (req: Request, res: Response) => {
    try {
        const executives = await LeadService.getSalesExecutives();
        res.json(executives);
    } catch (error: any) {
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
    } catch (error: any) {
        console.error('Assign lead error:', error);
        const status = error.message === 'Lead not found' || error.message === 'Sales executive not found' ? 404 : 400;
        res.status(status).json({ error: error.message || 'Failed to assign lead' });
    }
};

export const moveToWaitlist = async (req: Request, res: Response) => {
    const { friendlyId } = req.params;
    try {
        const lead = await LeadService.moveToWaitlist(friendlyId as string);
        res.json({ message: 'Lead moved to waitlist successfully', lead });
    } catch (error: any) {
        console.error('Move to waitlist error:', error);
        const status = error.message === 'Lead ID not found' || error.message === 'Lead not found' ? 404 : 400;
        res.status(status).json({ error: error.message || 'Failed to move lead to waitlist' });
    }
};


