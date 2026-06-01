"use client";

import { Children, PropsWithChildren, ReactNode, useEffect, useRef, useState } from "react";
import { MoreVertical } from "react-feather";
import { twMerge } from "tailwind-merge";
import Button from "./custom-button";
import CustomCard from "./custom-card";

type TCustomDropdownMenuProps = PropsWithChildren<{
  trigger?: ReactNode;
  triggerLabel?: string;
  menuClassName?: string;
  containerClassName?: string;
}>;

const DefaultTrigger = ({ label, open, onClick }: { label: string; open: boolean; onClick: () => void }) => (
  <Button
    type="button"
    variant="ghost"
    aria-haspopup="menu"
    aria-expanded={open}
    aria-label={label}
    title={label}
    className="w-auto px-0"
    onClick={onClick}
  >
    <MoreVertical size={16} />
  </Button>
);

const CustomDropdownMenu = ({ children, trigger, triggerLabel = "Plus d'actions", menuClassName, containerClassName }: TCustomDropdownMenuProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={twMerge("relative", containerClassName)}
    >
      {trigger ? (
        <div onClick={() => setOpen((current) => !current)}>{trigger}</div>
      ) : (
        <DefaultTrigger
          label={triggerLabel}
          open={open}
          onClick={() => setOpen((current) => !current)}
        />
      )}

      {open ? (
        <CustomCard className={twMerge("absolute right-0 top-full z-50 mt-2 min-w-52 p-2", menuClassName)}>
          <div className="flex flex-col gap-1">
            {items.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        </CustomCard>
      ) : null}
    </div>
  );
};

export default CustomDropdownMenu;
