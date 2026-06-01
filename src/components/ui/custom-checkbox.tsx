"use client";

import { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type TCheckboxProps = ComponentProps<"input">;

const CustomCheckBox = ({ className, ref, ...props }: TCheckboxProps) => {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={twMerge("h-4 w-4 rounded border-border text-primary focus:ring-primary focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60", className)}
      {...props}
    />
  );
};

export default CustomCheckBox;
