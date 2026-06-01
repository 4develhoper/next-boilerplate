"use client";

import { TSidebarItem } from "@/types/shared.types";
import { Home, Settings } from "react-feather";
import SidebarNavItem from "./sidebar-nav-item";
import { Suspense } from "react";

// ← Modifiez cette liste pour chaque nouveau projet
const navMenus: TSidebarItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    id: "dashboard",
    icon: Home,
  },
  {
    href: "/settings",
    label: "Paramètres",
    id: "settings",
    icon: Settings,
    adminOnly: true,
  },
];

const SidebarNavSection = ({ isAdmin }: { isAdmin: boolean }) => {
  const visible = navMenus.filter((m) => !m.adminOnly || isAdmin);
  return (
    <nav
      className="flex-1 px-4 py-4 flex-grow space-y-2"
      aria-label="Menu principal"
    >
      {visible.map((menu) => (
        <Suspense
          key={menu.id}
          fallback={null}
        >
          <SidebarNavItem item={menu} />
        </Suspense>
      ))}
    </nav>
  );
};

export default SidebarNavSection;
