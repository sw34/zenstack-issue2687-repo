import { PrismaClient } from "../../generated/prisma/client";
import { enhance } from "../../generated/zenstack/enhance";
import type { NextRequest } from "next/server";
import { env } from "process";

//log: ['query', 'info', 'warn', 'error'],
const createPrismaClient = () => new PrismaClient({ log: ["warn"] });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;

export async function getEnhancedPrisma(req: NextRequest) {
  const auth = req.headers.get("authorization");
  if (auth) {
    const token = auth.split("Bearer ")[1];
    if (token) {
      return enhance(db, { id: "test@example.com" }, { logPrismaQuery: true });
    }
  }
  return enhance(db, undefined, { logPrismaQuery: true });
}
