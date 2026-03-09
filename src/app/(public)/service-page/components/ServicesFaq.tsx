import { CircleHelp, ShieldCheck } from "lucide-react";

export default function ServicesFaq() {
  return (
    <section className="mt-10 border-t border-[#DCE3EE] pt-10">
      <h2 className="text-center text-3xl font-bold text-[#0F172A]">
        Questions Frequentes
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DCE3EE] bg-white p-6">
          <div className="flex items-start gap-3">
            <CircleHelp className="mt-0.5 h-5 w-5 text-[#1D4ED8]" />
            <div>
              <h3 className="text-base font-semibold text-[#101828]">
                Comment reserver un service ?
              </h3>
              <p className="mt-1 text-sm text-[#667085]">
                Selectionnez le service souhaite, choisissez un creneau horaire et confirmez
                votre adresse.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE3EE] bg-white p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 text-[#1D4ED8]" />
            <div>
              <h3 className="text-base font-semibold text-[#101828]">
                Les professionnels sont-ils verifies ?
              </h3>
              <p className="mt-1 text-sm text-[#667085]">
                Oui, chaque prestataire passe par un processus de validation rigoureux avant
                d&apos;integrer Siana Pro.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
