import React from "react";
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
    return <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white shadow-sm border border-gray-100">Chargement...</div>;
  }

  if (!currentLitige) {
    return <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-white shadow-sm border border-gray-100">Aucun litige sélectionné.</div>;
  }

  return (
    <div className="flex flex-1 flex-col rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center justify-between bg-white">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <MessageSquare size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">{currentLitige.title}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 md:gap-3 text-sm text-gray-500">
              <span className="font-semibold text-gray-600">{currentLitige.id}</span>
              <span className="hidden md:inline">•</span>
              <span>Ouvert le {currentLitige.opened_at}</span>
              <span className="hidden md:inline">•</span>
              <span className="rounded-md bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">{currentLitige.priority}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
            <Printer size={18} />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
            <Share2 size={18} />
          </button>
          <button className="flex h-9 items-center gap-2 rounded-lg border border-gray-200 px-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Archive size={16} />
            Archiver
          </button>
        </div>
      </div>

      {/* Mediator info */}
      <div className="flex items-center justify-between border-b border-gray-100 bg-[#f8fafc] px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            {currentLitige.mediator.name.charAt(0)}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">{currentLitige.mediator.name}</span>
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">{currentLitige.mediator.role}</span>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          {currentLitige.mediator.status}
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 bg-white">
        <div className="space-y-6">
          {currentLitige.messages.map((msg, idx) => {
            const isMe = msg.sender === "me";
            return (
              <div key={idx} className={clsx("flex w-full", isMe ? "justify-end" : "justify-start")}>
                <div className={clsx("flex max-w-[85%] md:max-w-[75%] gap-3", isMe ? "flex-row-reverse" : "flex-row")}>
                  {!isMe && (
                    <div className="flex h-8 w-8 mt-1 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {currentLitige.mediator.name.charAt(0)}
                    </div>
                  )}
                  <div className={clsx(
                    "relative flex flex-col rounded-2xl p-4 text-sm shadow-sm",
                    isMe ? "bg-[#1d5be3] text-white rounded-tr-sm" : "bg-[#f1f5f9] text-gray-800 rounded-tl-sm"
                  )}>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    <span className={clsx("mt-2 text-[10px] font-medium text-right opacity-80", isMe ? "text-blue-100" : "text-gray-500")}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-gray-100 p-4 bg-white">
        <div className="flex items-center gap-3">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
            <Paperclip size={20} />
          </button>
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Écrivez votre message..."
              className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-4 pr-4 text-sm text-gray-900 focus:border-[#1d5be3] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#1d5be3] transition-all"
            />
          </div>
          <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1d5be3] text-white shadow-sm shadow-blue-500/20 transition-colors hover:bg-blue-700">
            <Send size={18} className="-ml-1 translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}