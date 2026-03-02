import RegisterNavbar from "@/components/navigation/RegisterNavbar";
import RegisterForm from "@/app/(auth)/inscription/components/RegisterForm";

export const metadata = {
  title: "Inscription - Siana Pro",
  description: "Créez votre compte professionnel Siana Pro",
};

export default function RegisterPage() {
  return (
    <div className="h-screen bg-[#f8f7f4] flex flex-col overflow-hidden">
      {/* Navbar */}
      <RegisterNavbar />

      {/* Main Content */}
      <div className="flex-1 min-h-0 flex items-start justify-center overflow-y-auto">
        <RegisterForm />
      </div>
    </div>
  );
}
