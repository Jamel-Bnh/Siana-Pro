import Navbar from "@/components/navigation/Navbar";
import RegisterForm from "@/app/(auth)/inscription/components/RegisterForm";

export const metadata = {
  title: "Inscription - Siana Pro",
  description: "Créez votre compte professionnel Siana Pro",
};

export default function RegisterPage() {
  return (
    <div className="h-screen overflow-hidden bg-[#f8f7f4]">
      <div
        className="flex min-h-[133.333vh] w-[133.333%] origin-top-left scale-[0.75] flex-col"
        style={{ transformOrigin: "top left" }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <div className="flex-1 min-h-0 flex items-start justify-center overflow-y-auto">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
