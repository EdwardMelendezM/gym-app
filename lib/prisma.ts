import { PrismaClient } from "@prisma/client"

const options = {
    // log: ["error", "warn"],/**/
};

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient(options);

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
