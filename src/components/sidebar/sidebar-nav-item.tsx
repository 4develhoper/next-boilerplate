"use client";

import { TSidebarItem } from "@/types/shared.types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { useSidebar } from "./sidebar-context";

const SidebarNavItem = ({ item }: { item: TSidebarItem }) => {
  const pathname = usePathname();
  const { closeSidebar } = useSidebar();
  const isActive = pathname ? pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/")) : false;

  return (
    <Link
      href={item.href}
      onClick={closeSidebar}
      className={twMerge("w-full flex items-center gap-3 px-3 py-2.5 rounded text-accent font-medium text-sm", isActive && "font-semibold bg-primary/20")}
    >
      <item.icon size={18} />
      {item.label}
    </Link>
  );
};

export default SidebarNavItem;
