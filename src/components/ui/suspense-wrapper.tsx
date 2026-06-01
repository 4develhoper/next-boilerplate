import React, { PropsWithChildren, ReactNode, Suspense } from "react";

const SuspenseWrapper = ({ children, fallback }: PropsWithChildren<{ fallback?: ReactNode }>) => {
  return <Suspense fallback={fallback || "Chargement..."}>{children}</Suspense>;
};

export default SuspenseWrapper;
