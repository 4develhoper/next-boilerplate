import React, { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type TCustomInputProps = ComponentProps<"input">;

const CustomInput = (props: TCustomInputProps) => {
  return (
    <input
      {...props}
      className={twMerge(
        "w-full px-4 py-2.5 rounded border border-muted/30 text-sm text-dark placeholder-muted bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors",
        props.className
      )}
    />
  );
};

export default CustomInput;
