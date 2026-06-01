import AuthLayout from "@/components/layouts/auth-layout";
import { FC, PropsWithChildren } from "react";

const AuthRootLayout: FC<PropsWithChildren> = ({ children }) => {
  return <AuthLayout>{children}</AuthLayout>;
};

export default AuthRootLayout;
