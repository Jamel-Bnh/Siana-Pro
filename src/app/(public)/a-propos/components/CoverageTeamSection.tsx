const cities = [
  { name: "Grand Tunis", top: "20%" },
  { name: "Sousse", top: "48%" },
  { name: "Sfax", top: "72%" },
];

const teamMembers = [
  {
    name: "Sarah Ben Ali",
    role: "Responsable Opérations",
    gradient: "from-stone-300 to-stone-500",
  },
  {
    name: "Amine Kallel",
    role: "Directeur Technique",
    gradient: "from-slate-600 to-slate-800",
  },
];

export default function CoverageTeamSection() {
  return (
    <section className="py-20 lg:py-24 bg-white">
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

            {/* Stylised Tunisia map with pins */}
            <div className="relative bg-gray-50 rounded-2xl border border-gray-100 h-72 overflow-hidden">
              {/* Dotted background grid (decorative) */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Vertical dotted path line */}
              <div
                className="absolute left-1/2 top-8 bottom-8 w-0.5 border-l-2 border-dashed border-blue-300"
                style={{ transform: "translateX(-50%)" }}
              />

              {/* City pins */}
              {cities.map((city) => (
                <div
                  key={city.name}
                  className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
                  style={{ top: city.top }}
                >
                  {/* Pin */}
                  <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center shadow-md mb-1">
                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-gray-700 bg-white px-2 py-0.5 rounded-full shadow-sm border border-gray-100">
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
                  {/* Photo placeholder */}
                  <div className={`bg-linear-to-br ${member.gradient} h-52 relative overflow-hidden`}>
                    <svg
                      viewBox="0 0 100 100"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-40 opacity-20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="50" cy="30" r="18" fill="white" />
                      <ellipse cx="50" cy="84" rx="34" ry="28" fill="white" />
                    </svg>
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
            <blockquote className="border-l-4 border-blue-600 pl-5 py-1">
              <p className="text-gray-600 text-sm italic leading-relaxed">
                &ldquo;Notre objectif est de créer un impact positif sur l&apos;économie locale
                tout en offrant un service de classe mondiale.&rdquo;
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
