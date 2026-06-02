import { twMerge } from "tailwind-merge";

type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizes: Record<SpinnerSize, string> = {
  xs: "size-4 border-2",
  sm: "size-5 border-2",
  md: "size-7 border-[3px]",
  lg: "size-10 border-[3px]",
  xl: "size-14 border-4",
};

const Spinner = ({ size = "md", className }: { size?: SpinnerSize; className?: string }) => (
  <span
    role="status"
    aria-label="Chargement"
    className={twMerge(
      "inline-block rounded-full border-accent border-t-primary animate-spin",
      sizes[size],
      className,
    )}
  />
);

export default Spinner;
