import { APP_DATA } from "@/helpers/config";
import Spinner from "./spinner";

const LoadingScreen = () => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-surface">
    {/* Logo / icône */}
    <div className="flex size-16 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-8 text-white"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </div>

    {/* Nom de l'app */}
    <div className="flex flex-col items-center gap-1">
      <span className="font-montserrat text-xl font-semibold tracking-wide text-dark">
        {APP_DATA.name}
      </span>
      <span className="text-xs text-muted">{APP_DATA.slogan}</span>
    </div>

    {/* Spinner */}
    <Spinner size="lg" />
  </div>
);

export default LoadingScreen;
