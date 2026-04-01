"use client";
import {
  type ChangeEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ImagePlus, LoaderCircle, SendHorizonal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Input } from "@/components/ui/input";

type ComposerAttachment = {
  fileName: string;
  previewUrl: string;
  uploadedUrl: string | null;
  uploading: boolean;
  error: string | null;
};

type ChatComposerProps = {
  sendMessage: (input: {
    content: string;
    mediaUrl?: string;
    messageType?: "text" | "image";
  }) => Promise<unknown>;
  sendingMessage: boolean;
  uploadImage: (file: File) => Promise<string>;
  uploadingImage: boolean;
  onMessageSent: () => void;
};

export function ChatComposer({
  sendMessage,
  sendingMessage,
  uploadImage,
  uploadingImage,
  onMessageSent,
}: ChatComposerProps) {
  const [draft, setDraft] = useState("");
  const [attachment, setAttachment] = useState<ComposerAttachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadRequestRef = useRef(0);

  const clearAttachment = useCallback(() => {
    setAttachment((previous) => {
      if (previous?.previewUrl) {
        URL.revokeObjectURL(previous.previewUrl);
      }
      return null;
    });
  }, []);

  useEffect(() => {
    if (!attachment?.previewUrl) {
      return;
    }

    const previewUrl = attachment.previewUrl;
    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [attachment?.previewUrl]);

  const handlePickImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    const uploadId = uploadRequestRef.current + 1;
    uploadRequestRef.current = uploadId;

    clearAttachment();

    const previewUrl = URL.createObjectURL(file);
    setAttachment({
      fileName: file.name,
      previewUrl,
      uploadedUrl: null,
      uploading: true,
      error: null,
    });

    try {
      const uploadedUrl = await uploadImage(file);
      if (uploadRequestRef.current !== uploadId) {
        URL.revokeObjectURL(previewUrl);
        return;
      }

      setAttachment({
        fileName: file.name,
        previewUrl,
        uploadedUrl,
        uploading: false,
        error: null,
      });
    } catch (error) {
      if (uploadRequestRef.current !== uploadId) {
        URL.revokeObjectURL(previewUrl);
        return;
      }

      setAttachment({
        fileName: file.name,
        previewUrl,
        uploadedUrl: null,
        uploading: false,
        error:
          error instanceof Error
            ? error.message
            : "Impossible de téléverser cette image.",
      });
    }
  };

  const handleSend = async () => {
    const trimmedDraft = draft.trim();
    const uploadedUrl = attachment?.uploadedUrl ?? "";

    if (!trimmedDraft && !uploadedUrl) {
      return;
    }

    if (attachment?.uploading) {
      return;
    }

    try {
      await sendMessage({
        content: trimmedDraft,
        mediaUrl: uploadedUrl || undefined,
        messageType: uploadedUrl ? "image" : "text",
      });
      setDraft("");
      clearAttachment();
      onMessageSent();
    } catch {
      // handled by chat hook
    }
  };

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="shrink-0 border-t border-[#ece1d7] bg-[#faf7f3] px-2.5 py-2.5 md:px-4 md:py-3">
      {attachment ? (
        <div className="mb-2 rounded-2xl border border-[#efe1d5] bg-[#fff8f2] p-2">
          <div className="flex items-start gap-2">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-[#f4ebe3]">
              <Image
                height={48}
                width={48}
                src={attachment.previewUrl}
                alt={attachment.fileName}
                className="h-full w-full object-cover"
              />
              {attachment.uploading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin text-white" />
                </div>
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-[#241812] md:text-xs">
                {attachment.fileName}
              </p>
              <p className="mt-0.5 text-[10px] text-[#9a7965] md:text-[11px]">
                {attachment.uploading
                  ? "Téléversement en cours..."
                  : attachment.error
                    ? attachment.error
                    : "Image prête à être envoyée"}
              </p>
            </div>

            <button
              type="button"
              onClick={clearAttachment}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#ecd7c9] bg-white text-[#aa7755] transition hover:bg-[#fff1e7]"
              aria-label="Supprimer l'image"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-2 md:gap-2.5">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => {
            void handlePickImage(event);
          }}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingImage}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-transparent text-[#b06f44] transition hover:text-[#f06924] disabled:cursor-wait disabled:opacity-70 md:h-10 md:w-10"
          aria-label="Ajouter une image"
        >
          {uploadingImage ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <ImagePlus className="h-5 w-5" />
          )}
        </button>

        <div className="flex-1 rounded-2xl bg-[#fdfaf7] px-3 shadow-[inset_0_0_0_1px_rgba(237,226,215,0.8)] md:px-4">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleComposerKeyDown}
            placeholder="Écrivez votre message..."
            className="h-10 w-full border-none bg-transparent p-0 text-[13px] leading-5 text-[#2c211c] placeholder:text-[#b47649] shadow-none focus-visible:ring-0 md:h-11 md:text-[14px]"
          />
        </div>

        <Button
          type="button"
          onClick={() => void handleSend()}
          disabled={
            sendingMessage ||
            attachment?.uploading ||
            (!draft.trim() && !attachment?.uploadedUrl)
          }
          className="h-10 w-10 shrink-0 rounded-full bg-[#ff6a00] p-0 text-white shadow-[0_16px_30px_-12px_rgba(255,106,0,0.8)] transition hover:bg-[#ef6200] disabled:bg-[#f1c8ae] md:h-11 md:w-11"
          aria-label="Envoyer le message"
        >
          {sendingMessage ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <SendHorizonal className="h-4.5 w-4.5" />
          )}
        </Button>
      </div>
    </div>
  );
}
