import RegisterNavbar from "@/components/RegisterNavbar";
import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Inscription - Siana Pro",
  description: "Créez votre compte professionnel Siana Pro",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex flex-col">
      {/* Navbar */}
      <RegisterNavbar />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center">
        <RegisterForm />
      </div>
    </div>
  );
}
