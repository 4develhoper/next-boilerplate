import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  trustHost: true,
  pages: {
    signIn: "/connexion",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const isOnLogin = request.nextUrl.pathname.startsWith("/connexion");

      if (isLoggedIn && isOnLogin) {
        return Response.redirect(new URL("/dashboard", request.nextUrl));
      }

      return isLoggedIn;
    },
  },
  providers: [],
};
