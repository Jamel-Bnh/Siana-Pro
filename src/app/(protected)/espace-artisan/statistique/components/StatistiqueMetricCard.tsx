type StatistiqueMetricCardProps = {
  title: string;
  value: string | number;
  helper?: string;
  highlighted?: boolean;
  className?: string;
};

export default function StatistiqueMetricCard({
  title,
  value,
  helper,
  highlighted = false,
  className,
}: StatistiqueMetricCardProps) {
  if (highlighted) {
    return (
      <article className={`rounded-2xl bg-[#1d4ed8] p-5 text-white ${className || ""}`.trim()}>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/80">{title}</p>
        <p className="mt-2 text-4xl font-bold">{value}</p>
        {helper ? <p className="mt-1 text-xs text-white/90">{helper}</p> : null}
      </article>
    );
  }

  return (
    <article className={`rounded-2xl border border-[#dce3f1] bg-white p-5 ${className || ""}`.trim()}>
      <p className="text-sm text-[#667085]">{title}</p>
      <p className="mt-2 text-3xl font-bold text-[#101828]">{value}</p>
      {helper ? <p className="mt-1 text-xs text-[#667085]">{helper}</p> : null}
    </article>
  );
}
