import { execSync } from "child_process";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/lib/database/drizzle";
import { usersTable } from "@/lib/database/schema";

// ── 1. Push schema si la DB est fraîche ────────────────────────────────────
let schemaReady = false;

try {
  await db.select({ id: usersTable.id }).from(usersTable).limit(1);
  schemaReady = true;
} catch {
  // Table n'existe pas — fresh database
}

if (!schemaReady) {
  try {
    console.log("[startup] Fresh database — pushing Drizzle schema...");
    execSync("npx drizzle-kit push", { stdio: "inherit" });
    console.log("[startup] Schema applied.");
  } catch (err) {
    console.error("[startup] drizzle-kit push failed:", err);
  }
} else {
  console.log("[startup] Schema already applied — skipping push.");
}

// ── 2. Seed admin user si aucun n'existe ──────────────────────────────────
try {
  // Modifiez ADMIN_PHONE et ADMIN_PASSWORD pour chaque projet
  const ADMIN_PHONE = process.env.SEED_ADMIN_PHONE ?? "0000000000";
  const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "admin1234";
  const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";

  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.phone, ADMIN_PHONE)).limit(1);

  if (!existing.length) {
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await db.insert(usersTable).values({
      name: "Admin",
      phone: ADMIN_PHONE,
      password_hash: hashedPassword,
      email: ADMIN_EMAIL,
      role: "admin",
    });
    console.log(`[startup] Admin user created (phone: ${ADMIN_PHONE}).`);
  } else {
    console.log("[startup] Admin user already exists — skipping seed.");
  }
} catch (err) {
  console.error("[startup] Seed failed:", err);
}
