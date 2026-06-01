import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const isTurso = Boolean(process.env.TURSO_DATABASE_URL);

export default defineConfig({
  out: "./drizzle",
  schema: "./src/lib/database/schema.ts",
  dialect: isTurso ? "turso" : "sqlite",
  dbCredentials: isTurso
    ? {
        url: process.env.TURSO_DATABASE_URL!,
        authToken: process.env.TURSO_AUTH_TOKEN!,
      }
    : {
        url: process.env.DB_FILE_NAME!,
      },
});
