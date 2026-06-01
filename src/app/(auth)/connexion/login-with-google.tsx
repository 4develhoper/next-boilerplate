import GoogleSvg from "@/components/svg/google-svg";
import CustomButton from "@/components/ui/custom-button";
import { loginWithGoogleAction } from "./login.actions";

const LoginWithGoogle = () => {
  return (
    <form action={loginWithGoogleAction}>
      <CustomButton
        type="submit"
        className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-white border border-muted/30 rounded-lg text-dark text-sm font-medium hover:bg-surface transition-colors shadow-sm"
      >
        <GoogleSvg />
        Continuer avec Google
      </CustomButton>
    </form>
  );
};

export default LoginWithGoogle;
