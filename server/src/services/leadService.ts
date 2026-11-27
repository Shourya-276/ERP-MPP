/**
 * @file leadService.ts
 * @description Business logic and Prisma queries for lead lifecycle management,
 * receptionist statistics, executive assignment, and customer feedback.
 */
import prisma from '../config/prisma';
import { LeadStatus, LeadSource, Prisma } from '@prisma/client';

export interface LeadUserContext {
    userId?: number;
    id?: number;
    email?: string;
    role?: string;
}

export interface LeadInput {
    friendlyId?: string;
    createdByEmail?: string | null;
    createdById?: number | null;
    title?: string;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    gender?: string;
    age?: string | number;
    nationality?: string;
    aadhar?: string;
    email?: string;
    phone?: string;
    maritalStatus?: string;
    dob?: string;
    spouseName?: string;
    spousePhone?: string;
    residenceType?: string;
    address?: string;
    location?: string;
    city?: string;
    subLocation?: string;
    pinCode?: string;
    workType?: string;
    jobTitle?: string;
    orgName?: string;
    companyType?: string;
    businessType?: string;
    yearsInBusiness?: string | number;
    fieldOfWork?: string;
    yearsOfExperience?: string | number;
    prevOccupation?: string;
    yearsSinceRetirement?: string | number;
    department?: string;
    designation?: string;
    yearsOfService?: string | number;
    purpose?: string;
    config?: string;
    budget?: string;
    possession?: string;
    floor?: string;
    view?: string;
    source?: string;
    selectedSources?: string[];
    sourcesList?: string;
    showChannelPartner?: boolean;
    refName?: string;
    refContact?: string;
    cpFirm?: string;
    cpExec?: string;
    cpPhone?: string;
    signature?: string;
    consent?: boolean;
}

export interface FeedbackInput {
    onboarding: number;
    staff: number;
    projectShared: number;
    explanation: number;
    overall: number;
    comment?: string;
}

const SOCIAL_MEDIA_SOURCES = ['Facebook', 'Instagram', 'Youtube', 'Reels'];
const AD_SOURCES = ['Newspaper Ads', 'Billboards', 'Station Hoarding', 'Site Branding', 'Pole Branding'];

// Service for managing lead-related operations and feedback.
export class LeadService {
    /**
     * Generates a unique friendly ID like LEAD-0001
     */
    private static async generateFriendlyId(): Promise<string> {
        const lastLead = await prisma.lead.findFirst({
            orderBy: { id: 'desc' },
            select: { id: true }
        });

        const nextNumber = (lastLead?.id || 0) + 1;
        return `LEAD-${nextNumber.toString().padStart(4, '0')}`;
    }

    private static buildCreatorFilter(currentUser?: LeadUserContext): Prisma.LeadWhereInput {
        if (!currentUser || currentUser.role === 'ADMIN') {
            return {};
        }

        const userEmail = currentUser.email?.toLowerCase().trim();
        const userId = currentUser.userId ?? currentUser.id;
        if (!userEmail && !userId) {
            return {};
        }

        const conditions: Prisma.LeadWhereInput[] = [];
        if (userEmail) {
            conditions.push({ createdByEmail: { equals: userEmail, mode: 'insensitive' } });
        }
        if (userId) {
            conditions.push({ createdById: userId });
        }

        if (conditions.length === 1) {
            return conditions[0];
        } else if (conditions.length > 1) {
            return { OR: conditions };
        }

        return {};
    }

    /**
     * Maps frontend source selection into the LeadSource Prisma enum.
     */
    private static resolveLeadSource(data: LeadInput, fallback: LeadSource = LeadSource.WALK_IN): LeadSource {
        if (data.showChannelPartner) {
            return LeadSource.CHANNEL_PARTNER;
        }

        const selected = Array.isArray(data.selectedSources) && data.selectedSources.length > 0
            ? data.selectedSources[0]
            : null;

        if (selected) {
            if (SOCIAL_MEDIA_SOURCES.includes(selected)) {
                return LeadSource.SOCIAL_MEDIA;
            }
            if (selected === 'Google/Website') {
                return LeadSource.GOOGLE;
            }
            if (selected === 'Property portal') {
                return LeadSource.PROPERTY_PORTAL;
            }
            if (AD_SOURCES.includes(selected)) {
                return LeadSource.ADVERTISEMENT;
            }
            if (selected === 'Reference') {
                return LeadSource.REFERRAL;
            }
            if (selected === 'Walk-in' || selected === 'Walk-in / Direct' || selected === 'WALK_IN') {
                return LeadSource.WALK_IN;
            }
            return LeadSource.OTHER;
        }

        if (data.source && Object.values(LeadSource).includes(data.source as LeadSource)) {
            return data.source as LeadSource;
        }

        return fallback;
    }

    static async createLead(data: LeadInput, currentUser?: LeadUserContext) {
        const creatorEmail = (currentUser?.email || data.createdByEmail || null)?.toLowerCase().trim() || null;
        const creatorUserId = currentUser?.userId ?? currentUser?.id ?? data.createdById ?? null;

        // Check if lead already exists by friendlyId
        if (data.friendlyId) {
            const existingById = await prisma.lead.findUnique({
                where: { friendlyId: data.friendlyId }
            });
            if (existingById) {
                return await this.updateLead(data.friendlyId, {
                    ...data,
                    ...(existingById.createdByEmail ? {} : { createdByEmail: creatorEmail, createdById: creatorUserId })
                });
            }
        }

        // Check if phone already exists
        if (data.phone) {
            const existingLead = await prisma.lead.findUnique({
                where: { phone: data.phone }
            });

            if (existingLead) {
                return await this.updateLead(existingLead.friendlyId, {
                    ...data,
                    ...(existingLead.createdByEmail ? {} : { createdByEmail: creatorEmail, createdById: creatorUserId })
                });
            }
        }

        const friendlyId = await this.generateFriendlyId();

        // Clean data and build searchable customer name
        const customerName = `${data.firstName || ''} ${data.lastName || ''}`.trim();
        const sourceEnum = this.resolveLeadSource(data, LeadSource.WALK_IN);

        return await prisma.lead.create({
            data: {
                friendlyId,
                status: LeadStatus.VISIT,
                createdById: creatorUserId,
                createdByEmail: creatorEmail,

                // STEP 1: Personal Info
                title: data.title,
                firstName: data.firstName || '',
                middleName: data.middleName,
                lastName: data.lastName || '',
                customerName,
                gender: data.gender,
                age: data.age?.toString(),
                nationality: data.nationality,
                aadhar: data.aadhar,
                email: data.email,
                phone: data.phone || '',
                maritalStatus: data.maritalStatus,
                dob: data.dob,
                spouseName: data.spouseName,
                spousePhone: data.spousePhone,

                // STEP 2: Contact & Work Info
                residenceType: data.residenceType,
                address: data.address,
                location: data.location,
                city: data.city,
                subLocation: data.subLocation,
                pinCode: data.pinCode,
                workType: data.workType,
                jobTitle: data.jobTitle,
                orgName: data.orgName,
                companyType: data.companyType,
                businessType: data.businessType,
                yearsInBusiness: data.yearsInBusiness?.toString(),
                fieldOfWork: data.fieldOfWork,
                yearsOfExperience: data.yearsOfExperience?.toString(),
                prevOccupation: data.prevOccupation,
                yearsSinceRetirement: data.yearsSinceRetirement?.toString(),
                department: data.department,
                designation: data.designation,
                yearsOfService: data.yearsOfService?.toString(),

                // STEP 3: Property Details
                purpose: data.purpose,
                config: data.config,
                budget: data.budget,
                possession: data.possession,
                floor: data.floor,
                view: data.view,

                // STEP 4: Feedback & Sources
                source: sourceEnum,
                sourcesList: Array.isArray(data.selectedSources) ? data.selectedSources.join(', ') : null,
                refName: data.refName,
                refContact: data.refContact,
                cpFirm: data.cpFirm,
                cpExec: data.cpExec,
                cpPhone: data.cpPhone,
                signature: data.signature,
                consent: data.consent ?? true
            }
        });
    }

    static async getLeadByFriendlyId(friendlyId: string) {
        const lead = await prisma.lead.findUnique({
            where: { friendlyId },
            include: {
                assignedTo: {
                    select: { id: true, name: true, email: true, phone: true }
                }
            }
        });

        if (!lead) {
            throw new Error('Lead ID not found');
        }

        return lead;
    }

    static async updateToRevisit(friendlyId: string) {
        await this.getLeadByFriendlyId(friendlyId);

        return await prisma.lead.update({
            where: { friendlyId },
            data: {
                status: LeadStatus.REVISIT,
                interactions: {
                    create: {
                        type: 'Revisit',
                        content: 'Customer visited again. Status updated to REVISIT.'
                    }
                }
            }
        });
    }

    static async getRecentLeads(limit: number = 20, currentUser?: LeadUserContext) {
        const creatorFilter = this.buildCreatorFilter(currentUser);
        return await prisma.lead.findMany({
            where: creatorFilter,
            orderBy: { createdAt: 'desc' },
            take: limit,
            select: {
                friendlyId: true,
                customerName: true,
                phone: true,
                source: true,
                sourcesList: true,
                purpose: true,
                createdAt: true,
                status: true,
                isWaitlisted: true,
                assignedToId: true,
                assignedTo: {
                    select: { id: true, name: true }
                }
            }
        });
    }

    static async getReceptionistStats(currentUser?: LeadUserContext) {
        const creatorFilter = this.buildCreatorFilter(currentUser);

        const counts = await prisma.lead.groupBy({
            by: ['status'],
            where: creatorFilter,
            _count: {
                _all: true
            }
        });

        const visitCount = counts.find(c => c.status === LeadStatus.VISIT)?._count._all || 0;
        const revisitCount = counts.find(c => c.status === LeadStatus.REVISIT)?._count._all || 0;

        const assignedCount = await prisma.lead.count({
            where: {
                ...creatorFilter,
                assignedToId: { not: null }
            }
        });

        const waitlistCount = await prisma.lead.count({
            where: {
                ...creatorFilter,
                isWaitlisted: true
            }
        });

        const totalCount = await prisma.lead.count({
            where: creatorFilter
        });

        const pendingCount = await prisma.lead.count({
            where: {
                ...creatorFilter,
                assignedToId: null,
                isWaitlisted: false
            }
        });

        return {
            recentLeadsCount: totalCount,
            visitCount,
            revisitCount,
            totalVisitsRevisits: visitCount + revisitCount,
            assignedCount,
            pendingCount,
            waitlistCount
        };
    }

    static async searchLeads(query: string) {
        const searchQuery = query.trim();

        // If it's just numbers, try to match it as the numeric part of LEAD-XXXX
        const isNumeric = /^\d+$/.test(searchQuery);

        const leads = await prisma.lead.findMany({
            where: {
                OR: [
                    { friendlyId: { contains: searchQuery, mode: 'insensitive' } },
                    ...(isNumeric ? [{ friendlyId: { contains: searchQuery.padStart(4, '0'), mode: 'insensitive' as const } }] : []),
                    { customerName: { contains: searchQuery, mode: 'insensitive' } },
                    { phone: { contains: searchQuery, mode: 'insensitive' } }
                ]
            },
            take: 10,
            select: {
                friendlyId: true,
                customerName: true,
                phone: true,
                feedbacks: {
                    select: { id: true },
                    take: 1
                }
            }
        });

        return leads.map(lead => ({
            friendlyId: lead.friendlyId,
            customerName: lead.customerName,
            phone: lead.phone,
            hasFeedback: lead.feedbacks.length > 0
        }));
    }

    /**
     * Look up a lead by customer name (partial) and last 4 digits of phone.
     * Used by the Pre-Tag flow to detect existing leads before creating a duplicate.
     */
    static async lookupByNameAndPhone4(name: string, phone4: string) {
        const leads = await prisma.lead.findMany({
            where: {
                AND: [
                    { customerName: { contains: name.trim(), mode: 'insensitive' } },
                    { phone: { endsWith: phone4.trim() } }
                ]
            },
            take: 1,
            select: {
                friendlyId: true,
                customerName: true,
                phone: true,
                cpFirm: true,
                cpExec: true,
                cpPhone: true,
                updatedAt: true,
                assignedTo: {
                    select: {
                        name: true,
                        phone: true,
                        email: true
                    }
                }
            }
        });

        if (leads.length === 0) return null;

        const lead = leads[0];
        return {
            friendlyId: lead.friendlyId,
            customerName: lead.customerName,
            phone: lead.phone,
            cpFirm: lead.cpFirm,
            cpExec: lead.cpExec,
            cpPhone: lead.cpPhone,
            lastContactDate: lead.updatedAt,
            assignedTo: lead.assignedTo
                ? {
                    name: lead.assignedTo.name,
                    phone: lead.assignedTo.phone,
                    email: lead.assignedTo.email
                }
                : null
        };
    }

    static async saveFeedback(friendlyId: string, feedbackData: FeedbackInput) {
        const lead = await prisma.lead.findUnique({
            where: { friendlyId },
            select: { id: true }
        });

        if (!lead) {
            throw new Error('Lead ID not found');
        }

        return await prisma.feedback.create({
            data: {
                leadId: lead.id,
                onboarding: feedbackData.onboarding,
                staff: feedbackData.staff,
                projectShared: feedbackData.projectShared,
                explanation: feedbackData.explanation,
                overall: feedbackData.overall,
                comment: feedbackData.comment
            }
        });
    }

    /**
     * Returns all users with role SALES_EXECUTIVE along with how many leads
     * are currently assigned to each of them.
     */
    static async getSalesExecutives() {
        const executives = await prisma.user.findMany({
            where: { role: 'SALES_EXECUTIVE' },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                _count: {
                    select: { leads: true }
                }
            },
            orderBy: { name: 'asc' }
        });

        return executives.map((exec) => ({
            id: exec.id,
            name: exec.name,
            email: exec.email,
            phone: exec.phone,
            assignedLeadCount: exec._count.leads
        }));
    }

    /**
     * Assigns a lead to a sales executive by setting assignedToId.
     * Does NOT create any new records.
     */
    static async assignLead(friendlyId: string, salesExecutiveId: number) {
        const lead = await prisma.lead.findUnique({
            where: { friendlyId },
            select: { id: true }
        });

        if (!lead) {
            throw new Error('Lead not found');
        }

        const executive = await prisma.user.findFirst({
            where: { id: salesExecutiveId, role: 'SALES_EXECUTIVE' },
            select: { id: true, name: true }
        });

        if (!executive) {
            throw new Error('Sales executive not found');
        }

        return await prisma.lead.update({
            where: { friendlyId },
            data: {
                assignedToId: salesExecutiveId,
                isWaitlisted: false
            },
            select: {
                friendlyId: true,
                customerName: true,
                isWaitlisted: true,
                assignedTo: { select: { id: true, name: true } }
            }
        });
    }

    static async moveToWaitlist(friendlyId: string) {
        await this.getLeadByFriendlyId(friendlyId);

        return await prisma.lead.update({
            where: { friendlyId },
            data: {
                isWaitlisted: true,
                assignedToId: null
            },
            select: {
                friendlyId: true,
                customerName: true,
                status: true,
                isWaitlisted: true,
                assignedTo: { select: { id: true, name: true } }
            }
        });
    }

    static async updateLead(friendlyId: string, data: LeadInput) {
        const lead = await this.getLeadByFriendlyId(friendlyId);

        const getValue = <T>(incomingVal: T | undefined | null | '', existingVal: T): T => {
            if (incomingVal !== undefined && incomingVal !== null && incomingVal !== '') {
                return incomingVal;
            }
            return existingVal;
        };

        const firstName = getValue(data.firstName, lead.firstName) || '';
        const lastName = getValue(data.lastName, lead.lastName) || '';
        const customerName = `${firstName} ${lastName}`.trim() || lead.customerName;
        const sourceEnum = this.resolveLeadSource(data, lead.source);

        return await prisma.lead.update({
            where: { friendlyId },
            data: {
                title: getValue(data.title, lead.title),
                firstName: getValue(data.firstName, lead.firstName),
                middleName: getValue(data.middleName, lead.middleName),
                lastName: getValue(data.lastName, lead.lastName),
                customerName,
                gender: getValue(data.gender, lead.gender),
                age: data.age !== undefined && data.age !== null && data.age !== '' ? data.age.toString() : lead.age,
                nationality: getValue(data.nationality, lead.nationality),
                aadhar: getValue(data.aadhar, lead.aadhar),
                email: getValue(data.email, lead.email),
                phone: getValue(data.phone, lead.phone),
                maritalStatus: getValue(data.maritalStatus, lead.maritalStatus),
                dob: getValue(data.dob, lead.dob),
                spouseName: getValue(data.spouseName, lead.spouseName),
                spousePhone: getValue(data.spousePhone, lead.spousePhone),

                residenceType: getValue(data.residenceType, lead.residenceType),
                address: getValue(data.address, lead.address),
                location: getValue(data.location, lead.location),
                city: getValue(data.city, lead.city),
                subLocation: getValue(data.subLocation, lead.subLocation),
                pinCode: getValue(data.pinCode, lead.pinCode),
                workType: getValue(data.workType, lead.workType),
                jobTitle: getValue(data.jobTitle, lead.jobTitle),
                orgName: getValue(data.orgName, lead.orgName),
                companyType: getValue(data.companyType, lead.companyType),
                businessType: getValue(data.businessType, lead.businessType),
                yearsInBusiness: data.yearsInBusiness !== undefined && data.yearsInBusiness !== null && data.yearsInBusiness !== '' ? data.yearsInBusiness.toString() : lead.yearsInBusiness,
                fieldOfWork: getValue(data.fieldOfWork, lead.fieldOfWork),
                yearsOfExperience: data.yearsOfExperience !== undefined && data.yearsOfExperience !== null && data.yearsOfExperience !== '' ? data.yearsOfExperience.toString() : lead.yearsOfExperience,
                prevOccupation: getValue(data.prevOccupation, lead.prevOccupation),
                yearsSinceRetirement: data.yearsSinceRetirement !== undefined && data.yearsSinceRetirement !== null && data.yearsSinceRetirement !== '' ? data.yearsSinceRetirement.toString() : lead.yearsSinceRetirement,
                department: getValue(data.department, lead.department),
                designation: getValue(data.designation, lead.designation),
                yearsOfService: data.yearsOfService !== undefined && data.yearsOfService !== null && data.yearsOfService !== '' ? data.yearsOfService.toString() : lead.yearsOfService,

                purpose: getValue(data.purpose, lead.purpose),
                config: getValue(data.config, lead.config),
                budget: getValue(data.budget, lead.budget),
                possession: getValue(data.possession, lead.possession),
                floor: getValue(data.floor, lead.floor),
                view: getValue(data.view, lead.view),

                source: sourceEnum,
                sourcesList: Array.isArray(data.selectedSources) && data.selectedSources.length > 0
                    ? data.selectedSources.join(', ')
                    : (data.sourcesList || lead.sourcesList),
                refName: getValue(data.refName, lead.refName),
                refContact: getValue(data.refContact, lead.refContact),
                cpFirm: getValue(data.cpFirm, lead.cpFirm),
                cpExec: getValue(data.cpExec, lead.cpExec),
                cpPhone: getValue(data.cpPhone, lead.cpPhone),
                signature: getValue(data.signature, lead.signature),
                consent: data.consent ?? lead.consent
            }
        });
    }
}
