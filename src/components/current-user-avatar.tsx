import { auth } from "@/lib/auth";
import { Suspense } from "react";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const Content = async () => {
  const session = await auth();
  const name = session?.user?.name ?? "Utilisateur";
  const initials = getInitials(name);
  return (
    <div className="flex items-center gap-2">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">{initials}</div>
      <span className="max-w-[120px] truncate text-sm font-medium text-slate-700">{name}</span>
    </div>
  );
};

const CurrentUserAvatar = () => (
  <Suspense fallback={<div className="size-7 rounded-full bg-slate-200 animate-pulse" />}>
    <Content />
  </Suspense>
);

export default CurrentUserAvatar;
