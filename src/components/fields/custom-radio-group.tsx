"use client";

import { twMerge } from "tailwind-merge";
import CustomLabel from "../ui/custom-label";
import { Hint } from "../ui/hint";
import { RadioOption } from "@/types/field.types";
import CustomRadio from "../ui/custom-radio";

interface TRadioGroupProps {
  options: RadioOption[];
  className?: string;
  hint?: string;
  itemClassName?: string;
}

const CustomRadioGroup = ({ options, className, itemClassName, hint }: TRadioGroupProps) => {
  return (
    <div className={twMerge("space-y-3", className)}>
      {options.map((option, index) => (
        <CustomLabel
          key={option.inputProps?.id ?? option.inputProps?.value?.toString() ?? `radio-${index}`}
          className={twMerge("flex items-start gap-3 text-sm text-slate-700", itemClassName)}
        >
          <CustomRadio
            {...option.inputProps}
            className={twMerge("mt-0.5", option.inputProps?.className)}
          />
          <span>
            <span className="block">{option.label}</span>
            {option.hint ? <Hint className="mt-0.5">{option.hint}</Hint> : null}
          </span>
        </CustomLabel>
      ))}
      {hint ? <Hint className="mt-0.5">{hint}</Hint> : null}
    </div>
  );
};

export default CustomRadioGroup;
