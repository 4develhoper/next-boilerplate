"use server";

import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";
import { zLoginPayload } from "./login.schemas";
import { createSafeAction } from "next-safe-form";
import { tryCatch } from "@/helpers/utils";

export const loginCredentialsAction = createSafeAction({
  schema: zLoginPayload,
  handler: async (data) => {
    const [_, signInError] = await tryCatch(
      signIn("credentials", {
        phone: data.phone,
        password: data.password,
        redirect: false,
      })
    );

    if (signInError) throw new Error(signInError instanceof AuthError ? "Numéro de téléphone ou mot de passe incorrect" : signInError.message || "Erreur lors de la connexion");

    return { phone: "", password: "" };
  },
});

export async function loginWithGoogleAction() {
  await signIn("google", { redirectTo: "/dashboard" });
}
