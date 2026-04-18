"use client";

import Image from "next/image";
import { useEffect, useId, useMemo } from "react";

type ImageUploadFieldProps = {
  label: string;
  helperText?: string;
  file: File | null;
  existingUrl?: string;
  onFileChange: (file: File | null) => void;
};

export default function ImageUploadField({
  label,
  helperText,
  file,
  existingUrl,
  onFileChange,
}: ImageUploadFieldProps) {
  const inputId = useId();
  const localPreviewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : ""),
    [file],
  );

  useEffect(
    () => () => {
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }
    },
    [localPreviewUrl],
  );

  const displayUrl = localPreviewUrl || existingUrl || "";

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="text-sm font-semibold text-[#344054]">
        {label}
      </label>

      <div className="rounded-2xl border border-[#d9e3f4] bg-[#f8fbff] p-3">
        <input
          id={inputId}
          type="file"
          accept="image/*"
          onChange={(event) => onFileChange(event.target.files?.[0] || null)}
          className="block w-full text-sm text-[#475467] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#eaf0ff] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#1f4fbf] hover:file:bg-[#dde8ff]"
        />

        {helperText ? (
          <p className="mt-2 text-xs text-[#667085]">{helperText}</p>
        ) : null}

        {displayUrl ? (
          <div className="mt-3 overflow-hidden rounded-xl border border-[#d7e2f3] bg-white">
            <Image
              src={displayUrl}
              alt={label}
              width={640}
              height={288}
              unoptimized
              className="h-36 w-full object-cover"
            />
          </div>
        ) : (
          <div className="mt-3 flex h-36 items-center justify-center rounded-xl border border-dashed border-[#cfdaec] bg-white text-xs font-medium text-[#8aa0c8]">
            Apercu image
          </div>
        )}

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#667085]">
            {file
              ? `Nouveau fichier: ${file.name}`
              : existingUrl
                ? "Image actuelle enregistree."
                : "Aucune image selectionnee."}
          </p>

          <div className="flex items-center gap-3 text-xs font-semibold">
            {!file && existingUrl ? (
              <a
                href={existingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1f4fbf] underline"
              >
                Ouvrir l&apos;image
              </a>
            ) : null}

            {file ? (
              <button
                type="button"
                onClick={() => onFileChange(null)}
                className="text-[#b42318] hover:text-[#912018]"
              >
                Retirer
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
