import CurrentUserAvatar from "../current-user-avatar";
import DynamicPageName from "../dynamic-page-name";
import SidebarToggleButton from "../sidebar/sidebar-toggle-button";

const MainPageHeader = () => {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center border-b border-gray-200 bg-white p-4">
      <div className="flex flex-wrap w-full items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SidebarToggleButton />
          <DynamicPageName />
        </div>
        <CurrentUserAvatar />
      </div>
    </header>
  );
};

export default MainPageHeader;
