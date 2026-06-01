"use client";

export type TTabItem<T extends string> = { key: T; label: string };

interface TTabsProps<T extends string> {
  tabs: TTabItem<T>[];
  activeTab: string;
  onChange: (tab: T) => void;
}

const Tabs = <T extends string>({ tabs, activeTab, onChange }: TTabsProps<T>) => {
  return (
    <div
      className="bg-white border-b border-gray-100 overflow-x-auto w-fit"
      role="tablist"
    >
      <div className="flex gap-1 min-w-max sm:min-w-0 w-fit">
        {tabs.map(({ key, label }) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(key)}
              className={`relative px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${isActive ? "text-primary" : "text-gray-400 hover:text-gray-700"}`}
            >
              {label}
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
