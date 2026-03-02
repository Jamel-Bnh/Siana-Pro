/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

export default function LoginHero() {
  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/login.png"
        alt="Professionnel de la maintenance"
        fill
        className="object-cover object-top"
        priority
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12 text-white">
        <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
          Développez votre
          <br />
          activité avec Siana
          <br />
          Pro
        </h2>
        <p className="text-gray-200 text-sm lg:text-base leading-relaxed mb-8 max-w-md">
          Rejoignez la plus grande communauté de professionnels de la
          maintenance en Tunisie. Trouvez des clients, gérez vos chantiers et
          soyez payé en toute sécurité.
        </p>

        {/* Avatars + Trust Badge */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
            <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="User" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
            <div className="w-9 h-9 rounded-full bg-white-500 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
              +2k
            </div>
          </div>
          <span className="text-sm text-white-400 font-medium">
            Professionnels nous font confiance
          </span>
        </div>
      </div>
    </div>
  );
}
