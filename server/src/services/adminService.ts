/**
 * @file adminService.ts
 * @description Database operations for admin lead inspection and cascading deletions.
 */
import prisma from '../config/prisma';

/** Service encapsulating privileged admin queries and transactional deletes. */
export class AdminService {
    static async getAllLeads() {
        return await prisma.lead.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                friendlyId: true,
                customerName: true,
                phone: true,
                source: true,
                purpose: true,
                createdAt: true,
                createdByEmail: true,
                createdById: true,
                createdBy: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });
    }

    static async getLeadDetails(friendlyId: string) {
        const lead = await prisma.lead.findUnique({
            where: { friendlyId },
            include: {
                feedbacks: true,
                interactions: true,
                createdBy: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        if (!lead) {
            throw new Error('Lead not found');
        }

        return lead;
    }

    static async deleteLead(friendlyId: string) {
        // First get the lead to ensure it exists and get its internal ID
        const lead = await prisma.lead.findUnique({
            where: { friendlyId },
            select: { id: true }
        });

        if (!lead) {
            throw new Error('Lead not found');
        }

        // Use a transaction to ensure all related records and the lead are deleted together
        return await prisma.$transaction([
            prisma.feedback.deleteMany({
                where: { leadId: lead.id }
            }),
            prisma.interaction.deleteMany({
                where: { leadId: lead.id }
            }),
            prisma.lead.delete({
                where: { friendlyId }
            })
        ]);
    }

    static async deleteAllLeads() {
        return await prisma.$transaction([
            prisma.feedback.deleteMany({}),
            prisma.interaction.deleteMany({}),
            prisma.lead.deleteMany({})
        ]);
    }

    static async deleteAllCPs() {
        return await prisma.channelPartner.deleteMany({});
    }
}
