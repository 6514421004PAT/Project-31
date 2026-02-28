import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// สร้างออปชันแบบ bypass ค่า type
const prismaOptions: any = {
  datasources: {
    db: {
      url: "mysql://root:@localhost:3307/demo_order_04",
    },
  },
};

export const prisma =
  globalForPrisma.prisma || new PrismaClient(prismaOptions);

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;