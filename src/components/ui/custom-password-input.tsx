"use client";

import React, { ComponentProps, useState } from "react";
import { Eye, EyeOff } from "react-feather";
import { twMerge } from "tailwind-merge";
import CustomButton from "./custom-button";

type TCustomInputProps = ComponentProps<"input">;

const CustomPasswordInput = (props: TCustomInputProps) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={show ? "text" : "password"}
        className={twMerge(
          "w-full px-4 py-2.5 rounded border border-muted/30 text-sm text-dark placeholder-muted bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors",
          props.className
        )}
      />
      <CustomButton
        type="button"
        variant="ghost"
        onClick={() => setShow((v) => !v)}
        className="absolute right-4 top-3 cursor-pointer w-fit p-0 text-slate-400 hover:text-slate-600"
      >
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </CustomButton>
    </div>
  );
};

export default CustomPasswordInput;
