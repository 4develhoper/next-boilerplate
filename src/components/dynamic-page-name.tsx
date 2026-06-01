"use client";

import { usePathname } from "next/navigation";
import React, { Suspense } from "react";

const DynamicPageNameContent = () => {
  const pathname = usePathname();
  const normalized = pathname.replaceAll("/", " ").trim();
  return (
    <div className="flex-1 min-w-0">
      <h1 className="capitalize sm:text-xl font-bold text-gray-900 truncate">{normalized}</h1>
    </div>
  );
};

const DynamicPageName = () => (
  <Suspense fallback={"..."}>
    <DynamicPageNameContent />
  </Suspense>
);

export default DynamicPageName;
