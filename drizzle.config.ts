import { defineConfig } from "drizzle-kit";
import { env } from "@/env.server";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/lib/server/schema",
  dialect: "postgresql",
  dbCredentials: {
    url: env.DATABASE_URL,
  },
});
