export interface Video {
    id: string,
    title: string,
    description: string,
    publicId: string,
    originalSize: number,
    compressedSize: number,
    duration: number,
    createdAt: Date
}

// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export default prisma;
