import { ComponentProps, PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

function Modal({ open = false, className, children, ...props }: PropsWithChildren<{ open?: boolean } & ComponentProps<"dialog">>) {
  return (
    <dialog
      className={twMerge(
        "fixed inset-0 z-[1050] h-screen w-screen flex items-center justify-center bg-slate-950/50 p-4 transition-opacity duration-200",
        open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none",
        className
      )}
      {...props}
    >
      {children}
    </dialog>
  );
}

function ModalDialog({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge("w-full", className)}
      {...props}
    />
  );
}

function ModalContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge("overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl ring-1 ring-slate-200", className)}
      {...props}
    />
  );
}

function ModalHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge("flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4", className)}
      {...props}
    />
  );
}

function ModalBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge("px-4 py-2.5", className)}
      {...props}
    />
  );
}

function ModalFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twMerge("flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4", className)}
      {...props}
    />
  );
}

Modal.Dialog = ModalDialog;
Modal.Content = ModalContent;
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal;
