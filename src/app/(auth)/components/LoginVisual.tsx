import Image from "next/image";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const avatars = [
  { src: getStaticAssetUrl("/apropos/avatar1.png"), alt: "Professional 1" },
  { src: getStaticAssetUrl("/apropos/avatar2.png"), alt: "Professional 2" },
  { src: getStaticAssetUrl("/apropos/avatar1.png"), alt: "Professional 3" },
];

export default function LoginVisual() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background image */}
      <Image
        src={
          "https://res.cloudinary.com/db9w1kkz0/image/upload/v1775307235/siana-pro/ganfbsc2twmdwczxk4zv.jpg"
        }
        alt="Professionnel de la maintenance"
        fill
        className="object-cover fade-in zoom-in"
        sizes="(min-width: 1024px) 50vw, 100vw"
        priority
      />

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 pb-10 animate-stagger">
        {/* Heading */}
        <h1 className="text-white font-bold text-[70px] w-[70%] leading-tight mb-4 drop-shadow-lg stagger-item pop">
          Développez votre activité avec Siana Pro
        </h1>

        {/* Subheading */}
        <p className="text-white/85 text-xl leading-relaxed mb-6 max-w-xl stagger-item slide-up">
          Rejoignez la plus grande communauté de professionnels de la
          maintenance en Tunisie. Trouvez des clients, gérez vos chantiers et
          soyez payé en toute sécurité.
        </p>

        {/* Social proof row */}
        <div className="flex items-center gap-3 stagger-item">
          {/* Stacked avatars */}
          <div className="flex items-center">
            {avatars.map((avatar, i) => (
              <div
                key={i}
                className="relative w-9 h-9 rounded-full border-2 border-white overflow-hidden stagger-item"
                style={{
                  marginLeft: i === 0 ? 0 : -10,
                  zIndex: avatars.length - i,
                }}
              >
                <Image
                  src={avatar.src}
                  alt={avatar.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
            {/* +2k badge */}
            <div
              className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white border-2 border-white text-xs font-bold text-gray-800 stagger-item pop"
              style={{ marginLeft: -10, zIndex: 0 }}
            >
              +2k
            </div>
          </div>

          {/* Label */}
          <span className="text-white/90 text-sm font-medium">
            Professionnels nous font confiance
          </span>
        </div>
      </div>
    </div>
  );
}
