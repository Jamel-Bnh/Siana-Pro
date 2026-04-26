"use client";

import { useCallback, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CreditCard,
  MapPin,
  Search,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getStaticBackgroundImage } from "@/lib/cloudinary-static-assets";

export default function HeroSection() {
  const router = useRouter();
  const [service, setService] = useState("");
  const [location, setLocation] = useState("tunis");

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams();
    const serviceQuery = service.trim();
    const locationQuery = location.trim();

    if (serviceQuery) {
      params.set("q", serviceQuery);
    }

    if (locationQuery) {
      params.set("location", locationQuery);
    }

    const queryString = params.toString();
    router.push(queryString ? `/service-page?${queryString}` : "/service-page");
  }, [location, router, service]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: getStaticBackgroundImage("/accueil/homepage.png"),
          backgroundSize: "clamp(1480px, 108vw, 1760px) auto",
          backgroundPosition: "calc(50% + 160px) top -92px",
        }}
      />
      <div className="absolute inset-0 bg-[#091731]/72" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_50%)]" />

      <div className="relative mx-auto flex min-h-107.5 max-w-7xl flex-col items-center justify-center px-6 py-16 text-center lg:min-h-110 lg:px-10 lg:py-20">
        <span className="mb-4 inline-flex items-center rounded-full border border-[#ff7a1a]/30 bg-[#ff7a1a]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff7a1a]">
          N°1 EN TUNISIE
        </span>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-[0.98] text-white sm:text-5xl lg:text-[64px] lg:leading-[0.95]">
          <span className="block">Votre maison entre de</span>
          <span className="mt-2 block text-[#ff6a00]">bonnes mains</span>
        </h1>

        <p className="mt-5 max-w-3xl text-[15px] leading-7 text-white/80 sm:text-[17px]">
          Trouvez des artisans qualifiés et vérifiés pour tous vos besoins de maintenance à domicile en Tunisie. Plomberie, électricité, climatisation et plus.
        </p>

        <div className="mt-8 w-full max-w-4xl">
          <div className="rounded-[18px] border border-white/50 bg-white p-1.5 shadow-[0_18px_40px_rgba(15,23,42,0.28)] backdrop-blur-sm">
            <div className="flex flex-col gap-1.5 md:flex-row md:items-stretch">
              <label className="flex flex-1 items-center gap-3 rounded-[14px] px-4 py-3.5 md:px-5">
                <Search className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="text"
                  placeholder="Quel service recherchez-vous ?"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  onKeyDown={handleKeyDown}
                  className="min-w-0 flex-1 bg-transparent text-[15px] text-slate-700 outline-none placeholder:text-slate-400"
                />
              </label>

              <div className="hidden w-px self-stretch bg-slate-200/90 md:block" />

              <div className="flex items-center gap-3 rounded-[14px] px-4 py-3.5 md:min-w-45 md:px-5">
                <MapPin className="h-5 w-5 shrink-0 text-[#2563eb]" />
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="h-auto w-full border-0 bg-transparent p-0 text-[15px] font-medium text-slate-900 shadow-none focus:ring-0">
                    <SelectValue placeholder="Tunis" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="tunis">Tunis</SelectItem>
                      <SelectItem value="sfax">Sfax</SelectItem>
                      <SelectItem value="sousse">Sousse</SelectItem>
                      <SelectItem value="hammamet">Hammamet</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <button
                type="button"
                onClick={handleSearch}
                className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#2563eb] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d4ed8] md:min-w-47.5"
              >
                Rechercher
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-medium text-white/80">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#22c55e]" />
            Artisans Vérifiés
          </span>
          <span className="inline-flex items-center gap-2">
            <ThumbsUp className="h-4 w-4 text-[#22c55e]" />
            Satisfaction Garantie
          </span>
          <span className="inline-flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-[#22c55e]" />
            Prix Fixes
          </span>
        </div>
      </div>
    </section>
  );
}