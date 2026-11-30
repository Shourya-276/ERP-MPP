export interface Lead {
    id: number;
    friendlyId: string;
    customerName: string;
    phone: string;
    source: string;
    purpose: string;
    createdAt: string;
    createdByEmail?: string | null;
    createdById?: number | null;
    createdBy?: {
        id: number;
        name: string;
        email: string;
    } | null;
}

export interface ChannelPartner {
    id: number;
    cpName: string;
    firmName: string;
    phone: string;
    email: string | null;
    location: string | null;
    createdAt: string;
}
