"use client";

import { useRef, useState } from "react";

import { useVerificationB3 } from "../hooks/useVerificationB3";
import VerificationContainer from "./VerificationContainer";
import VerificationNavbar from "./VerificationNavbar";
import VerificationSidebar from "./VerificationSidebar";
import VerificationSupportFooter from "./VerificationSupportFooter";

export default function VerificationB3PageContent() {
  const { status, request, loading, error } = useVerificationB3();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const currentDoc = request?.patente_document || request?.cin_front || request?.cin_back || "";

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-4 py-5 sm:px-6">
      <div className="mx-auto w-full max-w-7xl rounded-[30px] border border-[#dbe5f6] bg-[#f5f8ff] p-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)] sm:p-6">
        <VerificationNavbar status={status} />

        {error ? (
          <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
          <VerificationContainer
            status={status}
            loading={loading}
            selectedFile={selectedFile}
            inputRef={inputRef}
            currentDoc={currentDoc}
            adminNote={request?.admin_note || ""}
            onFileSelect={setSelectedFile}
          />
          <VerificationSidebar />
        </div>

        <VerificationSupportFooter />
      </div>
    </section>
  );
}
