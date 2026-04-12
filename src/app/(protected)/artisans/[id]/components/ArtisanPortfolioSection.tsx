/* eslint-disable @next/next/no-img-element */

type ArtisanPortfolioSectionProps = {
  images: string[];
};

export default function ArtisanPortfolioSection({ images }: ArtisanPortfolioSectionProps) {
  return (
    <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
      <h2 className="text-[28px] font-extrabold text-[#111a2d]">Portfolio</h2>

      {images.length === 0 ? (
        <p className="mt-3 rounded-xl bg-[#f8faff] px-4 py-3 text-sm text-[#61749a]">
          Aucune realisation n&apos;a encore ete partagee.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {images.map((src) => (
            <div key={src} className="h-30 overflow-hidden rounded-lg bg-[#dbe3f1]">
              <img src={src} alt="Portfolio artisan" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
