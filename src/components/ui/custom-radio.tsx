import React, { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type TRadioProps = ComponentProps<"input">;

const CustomRadio = ({ ref, className, ...props }: TRadioProps) => {
  return (
    <input
      ref={ref}
      type="radio"
      className={twMerge("h-4 w-4 border-border text-primary focus:ring-primary focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60", className)}
      {...props}
    />
  );
};

export default CustomRadio;
