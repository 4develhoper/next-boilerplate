"use client";

import { twMerge } from "tailwind-merge";
import { CheckboxOption } from "@/types/field.types";
import CustomLabel from "../ui/custom-label";
import CustomCheckBox from "../ui/custom-checkbox";
import { Hint } from "../ui/hint";

type TCheckboxGroupProps = {
  options: CheckboxOption[];
  className?: string;
  itemClassName?: string;
};

const CustomCheckboxGroup = ({ options, className, itemClassName }: TCheckboxGroupProps) => {
  return (
    <div className={twMerge("space-y-3", className)}>
      {options.map((option, index) => (
        <CustomLabel
          key={option.inputProps?.id ?? option.inputProps?.name ?? `checkbox-${index}`}
          className={twMerge("flex items-start gap-3 text-sm text-slate-700", itemClassName)}
        >
          <CustomCheckBox
            {...option.inputProps}
            className={twMerge("mt-0.5", option.inputProps?.className)}
          />
          <span>
            <span className="block">{option.label}</span>
            {option.hint ? <Hint className="mt-0.5">{option.hint}</Hint> : null}
          </span>
        </CustomLabel>
      ))}
    </div>
  );
};

export default CustomCheckboxGroup;
