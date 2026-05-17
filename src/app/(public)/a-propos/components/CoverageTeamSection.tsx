"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { divIcon, type LatLngExpression } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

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

type CoverageCity = {
  name: string;
  description: string;
  position: LatLngExpression;
  accent: string;
};

const coverageCities: CoverageCity[] = [
  {
    name: "Grand Tunis",
    description: "Couverture quotidienne du nord-est",
    position: [36.8065, 10.1815],
    accent: "#1d4ed8",
  },
  {
    name: "Bizerte",
    description: "Interventions rapides",
    position: [37.2744, 9.8739],
    accent: "#2563eb",
  },
  {
    name: "Sousse",
    description: "Réseau service et support",
    position: [35.8256, 10.6418],
    accent: "#f97316",
  },
  {
    name: "Sfax",
    description: "Zone de forte croissance",
    position: [34.7406, 10.7603],
    accent: "#0f766e",
  },
  {
    name: "Gabès",
    description: "Expansion vers le sud",
    position: [33.8815, 10.0982],
    accent: "#7c3aed",
  },
];

const tunisCenter: LatLngExpression = [34.5, 9.6];

function createCoverageIcon(accent: string) {
  return divIcon({
    className: "",
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -12],
    html: `
      <span style="display:block;position:relative;width:26px;height:26px;">
        <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(255,255,255,0.42);box-shadow:0 0 0 10px rgba(255,255,255,0.10);"></span>
        <span style="position:absolute;inset:5px;border-radius:9999px;background:${accent};border:2px solid rgba(255,255,255,0.96);box-shadow:0 10px 18px rgba(15,23,42,0.18);"></span>
      </span>
    `,
  });
}

export default function CoverageTeamSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const animationFrameId = window.requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const markers = useMemo(
    () =>
      coverageCities.map((city) => ({
        ...city,
        icon: createCoverageIcon(city.accent),
      })),
    [],
  );

  return (
    <section className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Coverage map */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Disponible partout où vous êtes
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Siana Pro couvre actuellement les principales agglomérations
              tunisiennes et continue son expansion.
            </p>

            <div className="overflow-hidden rounded-3xl border border-[#d9e4f4] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
              <div className="relative h-90 bg-[#eaf2ff]">
                {mounted ? (
                  <MapContainer
                    center={tunisCenter}
                    zoom={6.7}
                    scrollWheelZoom={false}
                    className="h-full w-full"
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {markers.map((city) => (
                      <Marker
                        key={city.name}
                        position={city.position}
                        icon={city.icon}
                      >
                        <Popup>
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-900">
                              {city.name}
                            </p>
                            <p className="text-sm text-slate-600">
                              {city.description}
                            </p>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                ) : null}

                <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_14px_32px_rgba(15,23,42,0.14)] backdrop-blur-sm">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                    <span className="font-semibold text-slate-900">
                      Zones actives: Tunis, Bizerte, Sousse, Sfax, Gabès
                    </span>
                    <span>Support national en expansion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Team */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              L&apos;Équipe derrière la plateforme
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Des ingénieurs, designers et experts en relation client unis par
              une même passion : simplifier votre quotidien.
            </p>

            {/* Team photos */}
            <div className="grid grid-cols-2 gap-4 mb-7">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="relative rounded-2xl overflow-hidden group"
                >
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
                    <p className="text-white font-semibold text-sm leading-tight">
                      {member.name}
                    </p>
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
                &ldquo;Notre objectif est de créer un impact positif sur
                l&apos;économie locale tout en offrant un service de classe
                mondiale.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
