import React, { ComponentProps, ReactNode } from "react";
import CustomInput from "../ui/custom-input";
import { Hint } from "../ui/hint";
import CustomLabel from "../ui/custom-label";

interface TCustomInputFieldProps extends ComponentProps<"input"> {
  label?: string;
  htmlFor?: string;
  hint?: string | ReactNode;
}

const CustomInputField = ({ htmlFor, hint, label, ...props }: TCustomInputFieldProps) => {
  return (
    <div>
      {label ? (
        <CustomLabel
          label={label}
          required={props.required}
          htmlFor={htmlFor || props.id}
          className="block text-sm font-medium text-dark mb-1"
        />
      ) : null}
      <CustomInput {...props} />
      {hint ? <Hint className="mt-1">{hint}</Hint> : null}
    </div>
  );
};

export default CustomInputField;
