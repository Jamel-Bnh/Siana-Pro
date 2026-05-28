import Navbar from "@/components/navigation/Navbar";
import RegisterForm from "@/app/(auth)/inscription/components/RegisterForm";

export const metadata = {
  title: "Inscription - Siana Pro",
  description: "Créez votre compte professionnel Siana Pro",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] flex flex-col overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 flex items-start justify-center overflow-y-auto px-4 pt-0 pb-4 sm:px-6 sm:pt-0 sm:pb-6 lg:items-center lg:pt-0 lg:pb-5">
        <div className="w-full max-w-262.5 origin-top scale-[0.84] sm:scale-[0.88] lg:scale-[0.88] lg:origin-center">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
