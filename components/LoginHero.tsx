/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

export default function LoginHero() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/login.png"
        alt="Professionnel de la maintenance"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
