import React from "react";
import Image from "next/image";
import { LitigeData } from "../hooks/useArtisanLitiges";
import { MessageSquare, Printer, Share2, Archive, Paperclip, Send } from "lucide-react";
import clsx from "clsx";

export default function LitigesChatArea({
  currentLitige,
  loading,
}: {
  currentLitige: LitigeData["current_litige"] | undefined;
  loading: boolean;
}) {
  if (loading) {
    return <div className="flex min-h-[560px] flex-1 flex-col items-center justify-center rounded-[20px] border border-slate-200/80 bg-white text-sm text-slate-500 shadow-[0_12px_34px_rgba(15,23,42,0.06)]">Chargement...</div>;
  }

  if (!currentLitige) {
    return <div className="flex min-h-[560px] flex-1 flex-col items-center justify-center rounded-[20px] border border-slate-200/80 bg-white text-sm text-slate-500 shadow-[0_12px_34px_rgba(15,23,42,0.06)]">Aucun litige sélectionné.</div>;
  }

  return (
    <div className="flex min-h-[680px] flex-1 flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf4ff] text-[#1d5be3] shadow-[0_8px_18px_rgba(29,91,227,0.12)]">
            <MessageSquare size={23} />
          </div>
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-slate-950">{currentLitige.title}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-slate-500 sm:gap-3">
              <span className="font-semibold text-slate-400">{currentLitige.id}</span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span>Ouvert le {currentLitige.opened_at}</span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="rounded-full bg-[#edf4ff] px-2.5 py-1 text-[11px] font-semibold text-[#1d5be3]">{currentLitige.priority}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50">
            <Printer size={18} />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-50">
            <Share2 size={18} />
          </button>
          <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#edf2ff] px-3 text-sm font-semibold text-[#4961cf] transition-colors hover:bg-[#e2e9ff]">
            <Archive size={16} />
            Archiver
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[#fbfdff] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-white shadow-sm">
            <Image
              src={currentLitige.mediator.avatar || "/Service-P/technicien.avif"}
              alt={currentLitige.mediator.name}
              width={36}
              height={36}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-950">{currentLitige.mediator.name}</span>
            <span className="rounded-full bg-[#ecf7ef] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#18a05e]">{currentLitige.mediator.role}</span>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#18a05e]">
          <span className="h-2 w-2 rounded-full bg-[#18a05e]"></span>
          {currentLitige.mediator.status}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        <div className="space-y-6">
          {currentLitige.messages.map((msg, idx) => {
            const isMe = msg.sender === "me";
            return (
                <div key={idx} className={clsx("flex w-full", isMe ? "justify-end" : "justify-start")}> 
                <div className={clsx("flex max-w-[86%] gap-3 sm:max-w-[78%]", isMe ? "flex-row-reverse" : "flex-row")}> 
                  {!isMe && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
                      <Image
                        src={currentLitige.mediator.avatar || "/Service-P/technicien.avif"}
                        alt={currentLitige.mediator.name}
                        width={32}
                        height={32}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className={clsx(
                    "relative flex flex-col rounded-[18px] p-4 text-sm shadow-[0_10px_24px_rgba(15,23,42,0.06)]",
                    isMe ? "rounded-tr-sm bg-[#1d5be3] text-white" : "rounded-tl-sm bg-[#f4f7fb] text-slate-700"
                  )}>
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <span className={clsx("mt-2 text-[10px] font-medium text-right", isMe ? "text-blue-100/80" : "text-slate-400")}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
            <Paperclip size={20} />
          </button>
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Écrivez votre message..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d5be3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1d5be3]/10"
            />
          </div>
          <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1d5be3] text-white shadow-[0_10px_20px_rgba(29,91,227,0.24)] transition-colors hover:bg-[#174fd0]">
            <Send size={18} className="-ml-1 translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}