import { APP_DATA, CURRENT_YEAR } from "@/helpers/config";
import React from "react";

const Copyright = () => {
  return (
    <p className="relative z-10 text-white/40 text-xs">
      Copyright &copy; {CURRENT_YEAR} {APP_DATA.name}. All rights reserved
    </p>
  );
};

export default Copyright;
