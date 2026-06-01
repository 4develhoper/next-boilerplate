"use client";

import { TSelectProps } from "@/types/field.types";
import { twMerge } from "tailwind-merge";

const CustomSelect = ({ className, ref, ...props }: TSelectProps) => {
  return (
    <select
      ref={ref}
      className={twMerge(
        "block rounded w-full text-sm transition-colors placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400",
        "border px-4 py-2.5 border-muted/30 rounded",
        className
      )}
      {...props}
    />
  );
};

export default CustomSelect;
