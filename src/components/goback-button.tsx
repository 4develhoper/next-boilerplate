"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "react-feather";
import CustomButton from "./ui/custom-button";
import { twMerge } from "tailwind-merge";

const GobackButton = ({ className }: { className?: string }) => {
  const router = useRouter();
  return (
    <CustomButton
      variant="ghost"
      onClick={() => router.back()}
      className={twMerge("inline-flex items-center justify-center gap-1.5 hover:bg-border w-fit border-border px-4 transition-colors cursor-pointer", className)}
    >
      <ChevronLeft size={15} />
      Retour
    </CustomButton>
  );
};

export default GobackButton;
