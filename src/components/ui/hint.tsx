"use client";

import { THintProps } from "@/types/field.types";
import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

const Hint = forwardRef<HTMLParagraphElement, THintProps>(({ className, ...props }, ref) => {
  return (
    <p
      ref={ref}
      className={twMerge("text-sm text-slate-500", className)}
      {...props}
    />
  );
});

Hint.displayName = "Hint";

export { Hint };
