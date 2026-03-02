import Image from "next/image";

export default function LoginVisual() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Login side visual */}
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
