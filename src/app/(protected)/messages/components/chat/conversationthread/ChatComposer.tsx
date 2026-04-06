"use client";
import {
  type ChangeEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImagePlus, LoaderCircle, SendHorizonal, X } from "lucide-react";

import Image from "next/image";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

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
  const [isFocused, setIsFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadRequestRef = useRef(0);
  const reduceMotion = useReducedMotion();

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

    const pendingSend = sendMessage({
      content: trimmedDraft,
      mediaUrl: uploadedUrl || undefined,
      messageType: uploadedUrl ? "image" : "text",
    });

    setDraft("");
    clearAttachment();
    onMessageSent();

    try {
      await pendingSend;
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

  const canSend = Boolean(draft.trim() || attachment?.uploadedUrl);

  return (
    <div className="shrink-0 border-t border-[#ece1d7] bg-[#faf7f3] px-2.5 py-2.5 md:px-4 md:py-3">
      <AnimatePresence initial={false}>
        {attachment ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            style={{
              borderColor: "var(--chat-accent-soft-border)",
              backgroundColor: "var(--chat-accent-soft-bg)",
            }}
            className="mb-2 rounded-2xl border p-2"
          >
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

              <motion.button
                type="button"
                onClick={clearAttachment}
                whileHover={reduceMotion ? undefined : { opacity: 0.82 }}
                whileTap={reduceMotion ? undefined : { opacity: 0.64 }}
                style={{
                  borderColor: "var(--chat-accent-soft-border)",
                  color: "var(--chat-accent-soft-text)",
                }}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border bg-white transition hover:bg-[#f4efe9]"
                aria-label="Supprimer l'image"
              >
                <X className="h-3 w-3" />
              </motion.button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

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

        <motion.button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadingImage}
          style={{ color: "var(--chat-accent-soft-text)" }}
          whileHover={
            reduceMotion || uploadingImage
              ? undefined
              : {
                  opacity: 0.82,
                  boxShadow: "0 14px 28px -24px var(--chat-accent-glow)",
                }
          }
          whileTap={
            reduceMotion || uploadingImage ? undefined : { opacity: 0.64 }
          }
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center bg-transparent transition hover:text-[#2f2f2f] disabled:cursor-wait disabled:opacity-70 md:h-10 md:w-10"
          aria-label="Ajouter une image"
        >
          {uploadingImage ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <ImagePlus className="h-5 w-5" />
          )}
        </motion.button>

        <div
          style={
            isFocused
              ? {
                  boxShadow:
                    "inset 0 0 0 1px var(--chat-accent-soft-border), 0 18px 34px -28px var(--chat-accent-glow-strong)",
                }
              : undefined
          }
          className={cn(
            "flex-1 rounded-2xl bg-[#fdfaf7] px-3 transition-shadow md:px-4",
            isFocused ? "" : "shadow-[inset_0_0_0_1px_rgba(237,226,215,0.8)]",
          )}
        >
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleComposerKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Écrivez votre message..."
            className="h-10 w-full cursor-text border-none bg-transparent p-0 text-[13px] leading-5 text-[#2c211c] placeholder:text-[#9a816f] shadow-none focus-visible:ring-0 md:h-11 md:text-[14px]"
          />
        </div>

        <motion.button
          type="button"
          onClick={() => void handleSend()}
          disabled={sendingMessage || attachment?.uploading || !canSend}
          whileHover={
            reduceMotion || sendingMessage || !canSend || attachment?.uploading
              ? undefined
              : {
                  opacity: 0.9,
                  boxShadow: "0 20px 34px -16px var(--chat-accent-glow-strong)",
                }
          }
          whileTap={
            reduceMotion || sendingMessage || !canSend || attachment?.uploading
              ? undefined
              : { opacity: 0.75 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.18,
            ease: "easeOut",
          }}
          style={{
            backgroundColor:
              sendingMessage || attachment?.uploading || !canSend
                ? "#d8dde5"
                : "var(--chat-accent)",
            boxShadow:
              sendingMessage || attachment?.uploading || !canSend
                ? "none"
                : "0 18px 32px -14px var(--chat-accent-glow-strong)",
          }}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full p-0 text-white transition disabled:cursor-not-allowed md:h-11 md:w-11"
          aria-label="Envoyer le message"
        >
          {sendingMessage ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <SendHorizonal className="h-4.5 w-4.5" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
