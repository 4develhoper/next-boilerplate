import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const CustomLabel = ({ label, htmlFor, required, className, children }: { label?: string; required?: boolean; htmlFor?: string; className?: string; children?: ReactNode }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={twMerge("block text-sm font-medium text-dark mb-1", className)}
    >
      {children ? (
        children
      ) : (
        <>
          {label} <span className="text-primary ml-1">{required && "*"}</span>
        </>
      )}
    </label>
  );
};

export default CustomLabel;
