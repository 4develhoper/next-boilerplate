import { ComponentProps, ReactNode } from "react";
import CustomPasswordInput from "../ui/custom-password-input";
import { Hint } from "../ui/hint";
import CustomLabel from "../ui/custom-label";

interface TCustomPasswordInputFieldProps extends ComponentProps<"input"> {
  label?: string;
  htmlFor?: string;
  hint?: string | ReactNode;
}

const CustomPasswordInputField = ({ htmlFor, hint, label, ...props }: TCustomPasswordInputFieldProps) => {
  return (
    <div>
      {label ? (
        <CustomLabel
          label={label}
          required={props.required}
          htmlFor={htmlFor || props.id}
        />
      ) : null}
      <CustomPasswordInput {...props} />
      {hint ? <Hint className="mt-1">{hint}</Hint> : null}
    </div>
  );
};

export default CustomPasswordInputField;
