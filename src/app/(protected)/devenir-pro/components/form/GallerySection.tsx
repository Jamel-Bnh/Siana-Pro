import ImageUploadField from "./ImageUploadField";
import PortfolioUploadField from "./PortfolioUploadField";

type GallerySectionProps = {
  coverImageFile: File | null;
  coverImageUrl: string;
  onCoverImageChange: (file: File | null) => void;
  portfolioFiles: File[];
  portfolioUrls: string[];
  onPortfolioFilesChange: (files: File[]) => void;
};

export default function GallerySection({
  coverImageFile,
  coverImageUrl,
  onCoverImageChange,
  portfolioFiles,
  portfolioUrls,
  onPortfolioFilesChange,
}: GallerySectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#111a2d]">Images de la fiche</h2>
        <p className="mt-1 text-sm text-[#667085]">
          Ajoutez une image principale et des realisations pour le portfolio
          public.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ImageUploadField
          label="Image de couverture"
          helperText="Cette image sera visible en premier sur votre profil public."
          file={coverImageFile}
          existingUrl={coverImageUrl}
          onFileChange={onCoverImageChange}
        />

        <PortfolioUploadField
          files={portfolioFiles}
          existingUrls={portfolioUrls}
          onFilesChange={onPortfolioFilesChange}
        />
      </div>
    </section>
  );
}
