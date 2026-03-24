import { neon } from "@neondatabase/serverless";

export function getDb() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL is not set. Chat logging will not work.");
    return null;
  }
  return neon(process.env.DATABASE_URL);
}
