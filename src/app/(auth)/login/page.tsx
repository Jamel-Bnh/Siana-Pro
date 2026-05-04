import Navbar from "@/components/navigation/Navbar";
import LoginForm from "@/app/(auth)/login/components/LoginForm";
import LoginVisual from "@/app/(auth)/components/LoginVisual";

export const metadata = {
  title: "Connexion Pro - Siana Pro",
  description: "Connectez-vous à votre espace professionnel Siana Pro",
};

export default function LoginPage() {
  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-1 min-h-0">
        {/* Left: Login visual */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <LoginVisual />
        </div>

        {/* Right: Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center bg-white overflow-y-auto pb-20 md:pb-0">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
