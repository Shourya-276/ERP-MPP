/**
 * @file prisma.ts
 * @description Shared PrismaClient singleton instance used across backend services.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
