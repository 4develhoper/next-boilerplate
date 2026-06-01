import { APP_DATA } from "@/helpers/config";
import React from "react";

const SidebarHeader = () => {
  return (
    <div className="px-6 py-5 border-b border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <div>
          <p className="font-bold text-base leading-tight">{APP_DATA.name}</p>
          <p className="text-xs text-white/40 leading-tight">{APP_DATA.slogan}</p>
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
