import { cn } from "@/lib/utils";

type PanelProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
};

export default function Panel({
  title,
  description,
  children,
  className,
}: PanelProps) {
  return (
    <section className={cn("rounded-2xl border border-gray-200 bg-white p-6", className)}>
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      {description ? <p className="mt-1 text-sm text-gray-600">{description}</p> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </section>
  );
}
