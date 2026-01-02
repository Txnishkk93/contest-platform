import { PrismaClient } from "./generated/prisma";

export const client = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});
