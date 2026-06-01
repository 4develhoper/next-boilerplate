"use client";

import { LogOut } from "react-feather";
import CustomButton from "./ui/custom-button";
import { onLogout } from "@/helpers/functions";

const LogoutButton = () => {
  return (
    <CustomButton
      onClick={onLogout}
      variant="ghost"
      className="flex gap-2 items-center justify-center w-fit mx-auto"
      aria-label="Se déconnecter"
    >
      <LogOut size={15} />
      Déconnexion
    </CustomButton>
  );
};

export default LogoutButton;
