/**
 * @file cpService.ts
 * @description Business logic for Channel Partner creation and retrieval.
 */
import prisma from '../config/prisma';

/** Service managing Channel Partner records. */
export class ChannelPartnerService {
    static async createCP(data: { cpName: string; firmName: string; reraNumber?: string; phone: string; email?: string; visitingCard?: string; location?: string }) {
        // Check if phone already exists
        const existingCP = await prisma.channelPartner.findUnique({
            where: { phone: data.phone }
        });

        if (existingCP) {
            throw new Error(`A Channel Partner with phone ${data.phone} is already registered.`);
        }

        return await prisma.channelPartner.create({
            data: {
                cpName: data.cpName,
                firmName: data.firmName,
                reraNumber: data.reraNumber,
                phone: data.phone,
                email: data.email,
                visitingCard: data.visitingCard,
                location: data.location
            }
        });
    }

    static async getAllCPs() {
        return await prisma.channelPartner.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }
}
