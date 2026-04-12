import Link from "next/link";

export default function AvisHistoryFooter() {
  return (
    <article className="mt-2 rounded-3xl border-2 border-dashed border-[#cad7ef] bg-[#f2f6fe] px-6 py-10 text-center">
      <p className="text-[30px] font-bold text-[#10254d]">
        Vous avez atteint la fin de votre historique
      </p>
      <p className="mt-2 text-[16px] text-[#5673a4]">
        Continuez a faire confiance aux pros Siana pour embellir votre habitat.
      </p>
      <Link
        href="/espace-client/reservations"
        className="mt-5 inline-flex text-[17px] font-semibold text-[#2559c7] hover:underline"
      >
        Voir mes anciennes reservations
      </Link>
    </article>
  );
}
