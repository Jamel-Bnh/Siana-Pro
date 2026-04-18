import type { RefObject } from "react";
import { FileUp, UploadCloud } from "lucide-react";

import { toHumanFileSize } from "./verificationB3.helpers";

type VerificationUploadCardProps = {
  selectedFile: File | null;
  inputRef: RefObject<HTMLInputElement | null>;
  currentDoc: string;
  adminNote: string;
  onFileSelect: (file: File | null) => void;
};

export default function VerificationUploadCard({
  selectedFile,
  inputRef,
  currentDoc,
  adminNote,
  onFileSelect,
}: VerificationUploadCardProps) {
  return (
    <article className="rounded-3xl border border-[#d8e3f3] bg-white p-5 shadow-[0_6px_24px_rgba(16,24,40,0.05)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#0f172a]">Televerser votre extrait B3</h2>
          <p className="mt-2 text-sm text-[#667085]">Utilisez un document lisible en couleur (JPG, PNG ou WEBP).</p>
        </div>
        <span className="rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1d4ed8]">
          Requis
        </span>
      </div>

      <div className="mt-6 rounded-2xl border-2 border-dashed border-[#c8d6ee] bg-[#f8fbff] p-5 sm:p-7">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            onFileSelect(file);
          }}
        />

        <div className="flex flex-col items-center text-center">
          <div className="rounded-2xl bg-white p-3 shadow-sm">
            <UploadCloud className="h-8 w-8 text-[#2f63d5]" />
          </div>
          <p className="mt-4 text-base font-semibold text-[#111827]">{selectedFile ? selectedFile.name : "Glissez votre document ici"}</p>
          <p className="mt-1 text-sm text-[#667085]">ou choisissez un fichier depuis votre appareil</p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#c6d6ee] bg-white px-4 py-2 text-sm font-semibold text-[#1e3a8a] transition hover:border-[#93b4e3]"
          >
            <FileUp className="h-4 w-4" />
            Parcourir mes fichiers
          </button>

          <p className="mt-4 text-xs text-[#8a94a6]">Taille maximale recommandee: 10 MB</p>
        </div>
      </div>

      {selectedFile ? (
        <div className="mt-4 rounded-xl border border-[#d8e3f3] bg-[#f7faff] px-4 py-3 text-sm text-[#334155]">
          Fichier selectionne: <span className="font-semibold">{selectedFile.name}</span> ({toHumanFileSize(selectedFile.size)})
        </div>
      ) : null}

      {currentDoc ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Document actuel detecte dans votre dossier. {" "}
          <a href={currentDoc} target="_blank" rel="noreferrer" className="font-semibold underline">
            Ouvrir
          </a>
        </div>
      ) : null}

      {adminNote ? (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">Note de revision: {adminNote}</div>
      ) : null}
    </article>
  );
}
