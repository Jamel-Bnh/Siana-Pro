"use client";

import Image from "next/image";
import { useEffect, useId, useMemo } from "react";

type PortfolioUploadFieldProps = {
  files: File[];
  existingUrls: string[];
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
};

export default function PortfolioUploadField({
  files,
  existingUrls,
  onFilesChange,
  maxFiles = 8,
}: PortfolioUploadFieldProps) {
  const inputId = useId();
  const localPreviews = useMemo(
    () => files.map((file) => URL.createObjectURL(file)),
    [files],
  );

  useEffect(
    () => () => {
      localPreviews.forEach((url) => URL.revokeObjectURL(url));
    },
    [localPreviews],
  );

  const previewUrls = localPreviews.length > 0 ? localPreviews : existingUrls;

  return (
    <div className="space-y-2 md:col-span-2">
      <label htmlFor={inputId} className="text-sm font-semibold text-[#344054]">
        Portfolio
      </label>

      <div className="rounded-2xl border border-[#d9e3f4] bg-[#f8fbff] p-3">
        <input
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          onChange={(event) => {
            const nextFiles = Array.from(event.target.files || []).slice(
              0,
              maxFiles,
            );
            onFilesChange(nextFiles);
          }}
          className="block w-full text-sm text-[#475467] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#eaf0ff] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#1f4fbf] hover:file:bg-[#dde8ff]"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#667085]">
            {files.length > 0
              ? `${files.length} nouveau(x) fichier(s) selectionne(s)`
              : previewUrls.length > 0
                ? `${previewUrls.length} image(s) deja enregistree(s)`
                : "Aucune image portfolio pour le moment."}
          </p>

          {files.length > 0 ? (
            <button
              type="button"
              onClick={() => onFilesChange([])}
              className="text-xs font-semibold text-[#b42318] hover:text-[#912018]"
            >
              Vider la selection
            </button>
          ) : null}
        </div>

        {previewUrls.length > 0 ? (
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
            {previewUrls.map((url, index) => (
              <div
                key={`${url}-${index}`}
                className="group relative overflow-hidden rounded-xl border border-[#d7e2f3] bg-white"
              >
                <Image
                  src={url}
                  alt={`Portfolio ${index + 1}`}
                  width={192}
                  height={96}
                  unoptimized
                  className="h-24 w-full object-cover"
                />
                {files.length > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      onFilesChange(
                        files.filter((_, fileIndex) => fileIndex !== index),
                      )
                    }
                    className="absolute right-1 top-1 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    Retirer
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-3 flex h-24 items-center justify-center rounded-xl border border-dashed border-[#cfdaec] bg-white text-xs font-medium text-[#8aa0c8]">
            Apercus portfolio
          </div>
        )}
      </div>
    </div>
  );
}
