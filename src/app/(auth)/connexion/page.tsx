import LoginForm from "./login-form";

const LoginPage = () => {
  return (
    <main className="w-full max-w-sm">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-dark tracking-tight">Bon retour!</h1>
        <p className="text-muted text-sm mt-1">Connectez-vous pour continuer</p>
      </div>

      <LoginForm />
    </main>
  );
};

export default LoginPage;
