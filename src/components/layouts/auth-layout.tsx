import React, { PropsWithChildren } from "react";
import Copyright from "../ui/copyright";
import { APP_DATA } from "@/helpers/config";

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between bg-gradient-to-br from-primary to-secondary p-12 overflow-hidden">
        {/* Honeycomb background pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.12]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="honeycomb"
              x="0"
              y="0"
              width="42"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <polygon points="21,0 42,12 42,36 21,48 0,36 0,12" fill="none" stroke="white" strokeWidth="1.2" />
              <polygon points="0,36 21,48 21,72 0,84 -21,72 -21,48" fill="none" stroke="white" strokeWidth="1.2" />
              <polygon points="42,36 63,48 63,72 42,84 21,72 21,48" fill="none" stroke="white" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#honeycomb)" />
        </svg>

        {/* Accent glow */}
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 bg-white/15 rounded-lg">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">{APP_DATA.name}</span>
        </div>

        {/* Headline */}
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-snug mb-4">{APP_DATA.description}</h2>
          <p className="text-accent/80 text-sm leading-relaxed">{APP_DATA.slogan}</p>
        </div>

        <Copyright />
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-surface p-8">{children}</div>
    </div>
  );
};

export default AuthLayout;
