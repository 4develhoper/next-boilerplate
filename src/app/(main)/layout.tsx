import MainPageHeader from "@/components/layouts/main-page-header";
import SSEProvider from "@/components/providers/sse-provider";
import MainSidebar from "@/components/sidebar";
import { SidebarProvider } from "@/components/sidebar/sidebar-context";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import { getCurrentUserId } from "@/lib/get-session";
import { SessionProvider } from "next-auth/react";
import { PropsWithChildren } from "react";
import { twMerge } from "tailwind-merge";

const MainRootLayoutContent = async (props: PropsWithChildren) => {
  const userId = await getCurrentUserId();
  return (
    <SessionProvider>
      <SuspenseWrapper fallback={null}>
        <SSEProvider userId={userId} />
      </SuspenseWrapper>

      <SidebarProvider>
        <section className={twMerge("grid w-full min-h-screen bg-surface xl:grid-cols-[auto_1fr]")}>
          <MainSidebar />
          <div className="grid h-full min-w-0 grid-rows-[auto_1fr]">
            <MainPageHeader />
            <div className="h-full min-w-0 p-3 md:p-4 lg:p-5">{props.children}</div>
          </div>
        </section>
      </SidebarProvider>
    </SessionProvider>
  );
};

const MainRootLayout = (props: PropsWithChildren) => {
  return (
    <SuspenseWrapper>
      <MainRootLayoutContent {...props} />
    </SuspenseWrapper>
  );
};

export default MainRootLayout;
