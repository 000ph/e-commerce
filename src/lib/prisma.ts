import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const databaseUrl =
  process.env.DATABASE_URL ??
  "postgresql://ecommerce:ecommerce@localhost:5432/ecommerce?schema=public";
const poolSize = Number.parseInt(process.env.DATABASE_POOL_SIZE ?? "10", 10);
const adapter = new PrismaPg(
  {
    connectionString: databaseUrl,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
    max: Number.isNaN(poolSize) ? 10 : poolSize,
  },
  { schema: "public" },
);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    errorFormat: process.env.NODE_ENV === "production" ? "minimal" : "pretty",
    log: process.env.NODE_ENV === "production" ? ["error"] : ["warn", "error"],
    queryPlanCacheMaxSize: 100,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
