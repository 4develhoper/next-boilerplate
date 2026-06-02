import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { db } from "@/lib/database/drizzle";
import { usersTable } from "@/lib/database/schema";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Google,
    Credentials({
      credentials: {
        phone: { label: "Téléphone", type: "tel" },
        password: { label: "Mot de passe", type: "password" },
      },
      authorize: async (credentials) => {
        const phone = credentials?.phone as string | undefined;
        const password = credentials?.password as string | undefined;

        if (!phone || !password) return null;

        const [user] = await db.select().from(usersTable).where(eq(usersTable.phone, phone)).limit(1);
        if (!user) return null;
        if (user.disabled_at || !user.password_hash) return null;
        if (user.deleted_at) return null;

        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) return null;

        return {
          id: String(user.id),
          name: user.name,
          role: user.role,
        } as { id: string; name: string; role: string };
      },
    }),
  ],
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        const [existing] = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, profile.email)).limit(1);

        if (!existing) {
          await db.insert(usersTable).values({
            name: profile.name ?? "Utilisateur Google",
            email: profile.email,
            google_id: account.providerAccountId,
          });
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      if (account?.provider === "google" && token.email) {
        const [dbUser] = await db.select({ id: usersTable.id, role: usersTable.role }).from(usersTable).where(eq(usersTable.email, token.email)).limit(1);
        if (dbUser) {
          token.id = String(dbUser.id);
          token.role = dbUser.role;
        }
      } else if (user?.id) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "user";
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id) session.user.id = token.id as string;
      if (token.role) session.user.role = token.role as string;
      return session;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 jours
    updateAge: 24 * 60 * 60, // rafraîchissement toutes les 24h
  },
});
