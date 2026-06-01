"use client";

import { Menu } from "react-feather";
import { useSidebar } from "./sidebar-context";

const SidebarToggleButton = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      className="rounded-xl p-2 text-gray-500 transition-colors hover:bg-gray-100 xl:hidden"
      aria-label="Ouvrir le menu"
    >
      <Menu size={18} />
    </button>
  );
};

export default SidebarToggleButton;
