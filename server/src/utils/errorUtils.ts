import { Request } from 'express';

export interface AuthUser {
    id?: number;
    userId?: number;
    email?: string;
    role: string;
}

export interface AuthenticatedRequest extends Request {
    user?: AuthUser;
}

/**
 * Safely extract a human-readable error message from an unknown thrown value.
 */
export function getErrorMessage(error: unknown, fallback = 'An unexpected error occurred'): string {
    if (error instanceof Error) {
        return error.message || fallback;
    }
    if (typeof error === 'string' && error.length > 0) {
        return error;
         
    }
    return fallback;
}

/**
 * Safely extract an error code (e.g., Prisma error codes like 'P2002') from an unknown error.
 */
export function getErrorCode(error: unknown): string | undefined {
    if (typeof error === 'object' && error !== null && 'code' in error) {
        const code = (error as { code?: unknown }).code;
        return typeof code === 'string' ? code : undefined;
    }
    return undefined;
}
