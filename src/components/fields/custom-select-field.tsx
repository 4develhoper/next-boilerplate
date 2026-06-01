import { ComponentProps, ReactNode } from "react";
import CustomSelect from "../ui/custom-select";
import { Hint } from "../ui/hint";
import CustomLabel from "../ui/custom-label";

interface TCustomSelectFieldProps extends ComponentProps<"select"> {
  label?: string;
  htmlFor?: string;
  hint?: string | ReactNode;
}

const CustomSelectField = ({ htmlFor, hint, label, ...props }: TCustomSelectFieldProps) => {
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
      <CustomSelect {...props} />
      {hint ? <Hint className="mt-1">{hint}</Hint> : null}
    </div>
  );
};

export default CustomSelectField;
