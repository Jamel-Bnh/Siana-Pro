import ImageUploadField from "./ImageUploadField";

type VerificationDocsSectionProps = {
  patenteDocumentFile: File | null;
  patenteDocumentUrl: string;
  cinFrontFile: File | null;
  cinFrontUrl: string;
  cinBackFile: File | null;
  cinBackUrl: string;
  onPatenteDocumentChange: (file: File | null) => void;
  onCinFrontChange: (file: File | null) => void;
  onCinBackChange: (file: File | null) => void;
};

export default function VerificationDocsSection({
  patenteDocumentFile,
  patenteDocumentUrl,
  cinFrontFile,
  cinFrontUrl,
  cinBackFile,
  cinBackUrl,
  onPatenteDocumentChange,
  onCinFrontChange,
  onCinBackChange,
}: VerificationDocsSectionProps) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#111a2d]">
          Documents de verification
        </h2>
        <p className="mt-1 text-sm text-[#667085]">
          Importez les images de vos pieces. Les administrateurs les utilisent
          uniquement pour valider votre demande.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ImageUploadField
          label="Document patente"
          helperText="Image lisible de votre document de patente."
          file={patenteDocumentFile}
          existingUrl={patenteDocumentUrl}
          onFileChange={onPatenteDocumentChange}
        />

        <ImageUploadField
          label="CIN recto"
          helperText="Photo nette de la face avant de votre CIN."
          file={cinFrontFile}
          existingUrl={cinFrontUrl}
          onFileChange={onCinFrontChange}
        />

        <ImageUploadField
          label="CIN verso"
          helperText="Photo nette de la face arriere de votre CIN."
          file={cinBackFile}
          existingUrl={cinBackUrl}
          onFileChange={onCinBackChange}
        />
      </div>
    </section>
  );
}
