"use client";

import LoginWithCredentials from "./login-with-credentials";
import LoginWithGoogle from "./login-with-google";

const LoginForm = () => {
  return (
    <div className="space-y-4">
      <LoginWithCredentials />

      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-muted/25" />
        <span className="text-muted text-xs">ou</span>
        <div className="flex-1 h-px bg-muted/25" />
      </div>

      <LoginWithGoogle />
    </div>
  );
};

export default LoginForm;
