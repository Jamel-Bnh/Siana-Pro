"use client";

import { useRef, useState } from "react";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_FILE_SIZE_MB = 10;

interface AvatarUploaderProps {
  avatar?: string;
  name: string;
  onUpload: (file: File) => Promise<void>;
  onRemove: () => Promise<void>;
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }

  return fallback;
}

function isImageFile(file: File): boolean {
  if (file.type.startsWith("image/")) {
    return true;
  }

  return /\.(avif|bmp|gif|heic|heif|jpe?g|png|tiff?|webp)$/i.test(file.name);
}

export default function AvatarUploader({
  avatar,
  name,
  onUpload,
  onRemove,
}: AvatarUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isImageFile(file)) {
      setError("Format non pris en charge. Selectionnez une image valide.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError(`Fichier trop volumineux. Maximum ${MAX_FILE_SIZE_MB}MB.`);
      return;
    }

    setError(null);
    setUploading(true);
    try {
      await onUpload(file);
    } catch (uploadError) {
      setError(
        getErrorMessage(uploadError, "Echec du telechargement. Reessayez."),
      );
    } finally {
      setUploading(false);
    }

    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleRemove() {
    if (!avatar) return;

    setError(null);
    setRemoving(true);
    try {
      await onRemove();
    } catch (removeError) {
      setError(
        getErrorMessage(removeError, "Impossible de supprimer la photo."),
      );
    } finally {
      setRemoving(false);
    }
  }

  const busy = uploading || removing;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {/* Avatar preview */}
      <div className="relative shrink-0 self-center sm:self-auto">
        <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-gray-200 bg-[#8B9E8E]">
          {uploading ? (
            <div className="flex h-full w-full items-center justify-center bg-gray-100">
              <svg
                className="w-6 h-6 text-gray-400 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
            </div>
          ) : avatar ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={avatar}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white/60"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Info + actions */}
      <div className="min-w-0 flex-1 text-center sm:text-left">
        <p className="mb-1 text-base font-bold text-gray-900">
          Photo de profil
        </p>
        <p className="mb-3 text-sm leading-snug text-gray-400">
          Cette photo sera visible par les prestataires. PNG, JPG ou GIF (Max.
          2MB).
        </p>
        {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="rounded-lg border border-[rgba(17,82,212,0.15)] px-4 py-2 text-sm font-semibold text-blue-600 transition-colors hover:bg-blue-50 disabled:opacity-50"
          >
            {uploading ? "Telechargement..." : "Changer la photo"}
          </button>
          <button
            type="button"
            onClick={() => {
              void handleRemove();
            }}
            disabled={busy || !avatar}
            className="text-sm font-semibold text-red-500 hover:text-red-600 transition-colors"
          >
            {removing ? "Suppression..." : "Supprimer"}
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
