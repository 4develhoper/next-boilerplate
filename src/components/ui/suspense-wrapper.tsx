import React, { PropsWithChildren, ReactNode, Suspense } from "react";
import LoadingScreen from "./loading-screen";

const SuspenseWrapper = ({ children, fallback }: PropsWithChildren<{ fallback?: ReactNode }>) => {
  return <Suspense fallback={fallback ?? <LoadingScreen />}>{children}</Suspense>;
};

export default SuspenseWrapper;
