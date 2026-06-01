import "server-only";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function getCurrentUserId(): Promise<number> {
  const session = await auth();
  if (!session?.user?.id) redirect("/connexion");
  return Number(session.user.id);
}

export async function getCurrentUserRole(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) redirect("/connexion");
  return session.user.role ?? "user";
}
