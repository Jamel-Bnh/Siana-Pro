import Image from "next/image";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const teamMembers = [
  {
    name: "Sarah Ben Ali",
    role: "Responsable Opérations",
    photo: getStaticAssetUrl("/apropos/avatar1.png"),
  },
  {
    name: "Amine Kallel",
    role: "Directeur Technique",
    photo: getStaticAssetUrl("/apropos/avatar2.png"),
  },
];

export default function CoverageTeamSection() {
  return (
    <section className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left: Coverage map */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Disponible partout où vous êtes
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-10">
              Siana Pro couvre actuellement les principales agglomérations tunisiennes
              et continue son expansion.
            </p>

            {/* City pins — vertical stack with dashed line */}
            <div className="relative h-56 flex flex-col items-center justify-between py-3">

              {[
                { name: "Grand Tunis", offsetClass: "" },
                { name: "Sousse", offsetClass: "translate-x-6" },
                { name: "Sfax", offsetClass: "translate-x-7" },
              ].map((city) => (
                <div key={city.name} className={`relative z-10 flex flex-col items-center ${city.offsetClass}`}>
                  <div className="w-7 h-7 bg-blue-700 rounded-full flex items-center justify-center shadow-sm mb-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-800 bg-white px-2 py-0.5 rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
                    {city.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Team */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              L&apos;Équipe derrière la plateforme
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Des ingénieurs, designers et experts en relation client unis par une même
              passion : simplifier votre quotidien.
            </p>

            {/* Team photos */}
            <div className="grid grid-cols-2 gap-4 mb-7">
              {teamMembers.map((member) => (
                <div key={member.name} className="relative rounded-2xl overflow-hidden group">
                  {/* Photo */}
                  <div className="h-52 relative overflow-hidden bg-gray-200">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  {/* Name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent px-3 py-3">
                    <p className="text-white font-semibold text-sm leading-tight">{member.name}</p>
                    <p className="text-gray-300 text-xs">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="bg-[#f3f6fb] border border-[#e7edf6] rounded-2xl px-4 py-3 flex items-center gap-3">
              <div className="shrink-0 w-8 h-8 bg-white rounded-full border border-[#e9eef6] shadow-[0_3px_8px_rgba(15,23,42,0.08)] flex items-center justify-center">
                <svg
                  aria-hidden
                  className="w-4 h-4"
                  style={{ transform: "scaleX(-1)" }}
                  viewBox="0 0 64 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 2C10.82 2 5 7.82 5 15C5 18.14 6.11 20.85 7.98 23.02L17 36H28L20.64 25.4C25.44 24.08 29 19.69 29 14.5C29 7.6 23.4 2 16.5 2H18Z"
                    fill="#1E43EE"
                  />
                  <path
                    d="M46 2C38.82 2 33 7.82 33 15C33 18.14 34.11 20.85 35.98 23.02L45 36H56L48.64 25.4C53.44 24.08 57 19.69 57 14.5C57 7.6 51.4 2 44.5 2H46Z"
                    fill="#1E43EE"
                  />
                </svg>
              </div>
              <p className="text-[#6d7e9b] text-sm italic leading-relaxed font-medium">
                &ldquo;Notre objectif est de créer un impact positif sur l&apos;économie locale
                tout en offrant un service de classe mondiale.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
