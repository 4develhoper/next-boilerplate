import { twMerge } from "tailwind-merge";
import LogoutButton from "../logout-button";
import SidebarHeader from "./sidebar-header";
import SidebarShell from "./sidebar-shell";
import SidebarNavSection from "./sidebar-nav-section";
import { auth } from "@/lib/auth";
import SuspenseWrapper from "../ui/suspense-wrapper";

const MainSidebarContent = async () => {
  const session = await auth();
  const isAdmin = session?.user?.role === "admin";
  return (
    <SidebarShell>
      <div className={twMerge("flex h-full flex-col bg-dark text-white")}>
        <SidebarHeader />
        <SidebarNavSection isAdmin={isAdmin} />
        <div className="border-t border-white/10 px-4 py-4">
          <LogoutButton />
        </div>
      </div>
    </SidebarShell>
  );
};

const MainSidebar = () => (
  <SuspenseWrapper>
    <MainSidebarContent />
  </SuspenseWrapper>
);

export default MainSidebar;
