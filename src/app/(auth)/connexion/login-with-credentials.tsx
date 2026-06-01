import CustomInputField from "@/components/fields/custom-input-field";
import { useSafeActionForm } from "next-safe-form";
import { loginCredentialsAction } from "./login.actions";
import toast from "react-hot-toast";
import CustomButton from "@/components/ui/custom-button";
import { useRouter } from "next/navigation";

const initialValues = {
  phone: "",
  password: "",
};

const LoginWithCredentials = () => {
  const router = useRouter();
  const { formAction, data, fieldsErrors } = useSafeActionForm({
    action: loginCredentialsAction,
    initialValues,
    onSuccess: () => {
      router.push("/dashboard");
      router.refresh();
    },
    onError: (error) => toast.error(error || "Erreur lors de la connexion"),
  });

  return (
    <form
      className="space-y-4"
      action={formAction}
    >
      <CustomInputField
        label="Numéro de téléphone"
        id="phone"
        type="tel"
        defaultValue={data.phone}
        placeholder="Votre numéro de téléphone"
        required
        name="phone"
        hint={fieldsErrors?.phone}
      />

      <CustomInputField
        label="Mot de passe"
        id="password"
        type="password"
        defaultValue={data.password}
        placeholder="Votre mot de passe"
        required
        name="password"
        hint={fieldsErrors?.password}
      />

      <CustomButton type="submit">Je me connecte</CustomButton>
    </form>
  );
};

export default LoginWithCredentials;
