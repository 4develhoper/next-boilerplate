import "dotenv/config";
import { db } from "../src/lib/database/drizzle";
import { usersTable } from "../src/lib/database/schema";
import bcrypt from "bcryptjs";

async function seedUser() {
  const phone = process.env.SEED_ADMIN_PHONE ?? "0000000000";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "admin1234";
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";

  const hashedPassword = await bcrypt.hash(password, 10);

  await db
    .insert(usersTable)
    .values({
      name: "Admin",
      phone,
      password_hash: hashedPassword,
      email,
      role: "admin",
    })
    .onConflictDoNothing();

  console.log("Admin user seeded.");
  console.log(`  Téléphone : ${phone}`);
  console.log(`  Email     : ${email}`);
  process.exit(0);
}

seedUser().catch((err) => {
  console.error("Erreur lors du seed :", err);
  process.exit(1);
});
