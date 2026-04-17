import type { RefObject } from "react";

import VerificationStatsGrid from "./VerificationStatsGrid";
import VerificationUploadCard from "./VerificationUploadCard";
import type { VerificationStatus } from "./verificationB3.helpers";

type VerificationContainerProps = {
  status: VerificationStatus;
  loading: boolean;
  selectedFile: File | null;
  inputRef: RefObject<HTMLInputElement | null>;
  currentDoc: string;
  adminNote: string;
  onFileSelect: (file: File | null) => void;
};

export default function VerificationContainer({
  status,
  loading,
  selectedFile,
  inputRef,
  currentDoc,
  adminNote,
  onFileSelect,
}: VerificationContainerProps) {
  return (
    <div className="space-y-6">
      <VerificationUploadCard
        selectedFile={selectedFile}
        inputRef={inputRef}
        currentDoc={currentDoc}
        adminNote={adminNote}
        onFileSelect={onFileSelect}
      />
      <VerificationStatsGrid status={status} loading={loading} />
    </div>
  );
}
