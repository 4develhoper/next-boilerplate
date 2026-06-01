"use client";

import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";
import { useSidebar } from "./sidebar-context";

const SidebarShell = ({ children }: PropsWithChildren) => {
  const { isOpen, closeSidebar } = useSidebar();

  return (
    <>
      <button
        type="button"
        aria-label="Fermer le menu"
        onClick={closeSidebar}
        className={twMerge(
          "fixed inset-0 z-30 bg-slate-950/40 transition-opacity xl:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        className={twMerge(
          "fixed inset-y-0 left-0 z-40 h-screen w-70 overflow-y-auto bg-dark text-white transition-transform duration-300 ease-in-out xl:sticky xl:top-0 xl:z-auto xl:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Navigation principale"
      >
        {children}
      </aside>
    </>
  );
};

export default SidebarShell;
