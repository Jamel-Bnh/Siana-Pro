import { BadgeCheck } from "lucide-react";

type B3BadgeProps = {
  className?: string;
};

export default function B3Badge({ className = "" }: B3BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border-2 border-white bg-[#22C55E] px-2 py-0.5 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] ${className}`}
    >
      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-white" />
      <span className="text-[10px] font-bold leading-3.75 text-white">B3</span>
    </span>
  );
}
