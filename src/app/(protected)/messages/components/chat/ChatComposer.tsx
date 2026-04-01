"use client";

/* eslint-disable @next/next/no-img-element */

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

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="shrink-0 border-t border-[#ece1d7] bg-[#faf7f3] px-4 py-4 md:px-8">
      {attachment ? (
        <div className="mb-3 rounded-[16px] border border-[#efe1d5] bg-[#fff8f2] p-3">
          <div className="flex items-start gap-3">
            <div className="relative h-[72px] w-[72px] overflow-hidden rounded-[12px] bg-[#f4ebe3]">
              <img
                src={attachment.previewUrl}
                alt={attachment.fileName}
                className="h-full w-full object-cover"
              />
              {attachment.uploading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <LoaderCircle className="h-5 w-5 animate-spin text-white" />
                </div>
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#241812]">
                {attachment.fileName}
              </p>
              <p className="mt-1 text-xs text-[#9a7965]">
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ecd7c9] bg-white text-[#aa7755] transition hover:bg-[#fff1e7]"
              aria-label="Supprimer l'image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3 md:gap-4">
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
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-transparent text-[#b06f44] transition hover:text-[#f06924] disabled:cursor-wait disabled:opacity-70 md:h-12 md:w-12"
          aria-label="Ajouter une image"
        >
          {uploadingImage ? (
            <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : (
            <ImagePlus className="h-7 w-7" />
          )}
        </button>

        <div className="flex-1 rounded-[24px] bg-[#fdfaf7] px-5 shadow-[inset_0_0_0_1px_rgba(237,226,215,0.8)] md:rounded-[26px] md:px-6">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleComposerKeyDown}
            placeholder="Écrivez votre message..."
            rows={1}
            className="max-h-36 min-h-[64px] w-full resize-none bg-transparent py-4 text-[15px] leading-7 text-[#2c211c] placeholder:text-[#b47649] md:min-h-[70px] md:py-5 md:text-[16px]"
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
          className="h-[52px] w-[52px] shrink-0 rounded-full bg-[#ff6a00] p-0 text-white shadow-[0_16px_30px_-12px_rgba(255,106,0,0.8)] transition hover:bg-[#ef6200] disabled:bg-[#f1c8ae] md:h-14 md:w-14"
          aria-label="Envoyer le message"
        >
          {sendingMessage ? (
            <LoaderCircle className="h-5 w-5 animate-spin" />
          ) : (
            <SendHorizonal className="h-6 w-6" />
          )}
        </Button>
      </div>
    </div>
  );
}
