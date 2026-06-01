import { ComponentProps, PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

export type TButtonVariant = "primary" | "outline" | "ghost" | "secondary";
interface TCustomButtonProps extends ComponentProps<"button"> {
  variant?: TButtonVariant;
}

const buttonVariant: Record<TButtonVariant, string> = {
  primary: "hover:bg-secondary bg-primary text-white",
  ghost: "bg-transparent hover:bg-transparent",
  secondary: "bg-secondary hover:bg-primary text-white",
  outline: "hover:bg-secondary hover:text-white border border-primary py-2",
};

const CustomButton = ({ children, variant = "primary", ...props }: PropsWithChildren<TCustomButtonProps>) => {
  return (
    <button
      {...props}
      className={twMerge(
        "w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded text-sm font-medium transition-colors cursor-pointer",
        buttonVariant[variant],
        props.className
      )}
    >
      {children}
    </button>
  );
};

export default CustomButton;
