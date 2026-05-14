import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type PasswordChangeModalProps = {
  open: boolean;
  submitting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onSubmit: (payload: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => Promise<void>;
};

export default function PasswordChangeModal({
  open,
  submitting,
  errorMessage,
  onClose,
  onSubmit,
}: PasswordChangeModalProps) {
  const shouldReduceMotion = useReducedMotion();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    // schedule reset asynchronously to avoid synchronous setState in effect
    Promise.resolve().then(() => {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setValidationError(null);
    });
  }, [open]);

  async function handleSubmit() {
    setValidationError(null);

    if (!currentPassword || !newPassword) {
      setValidationError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (newPassword.length < 8) {
      setValidationError(
        "Le nouveau mot de passe doit contenir au moins 8 caracteres.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setValidationError("La confirmation du mot de passe ne correspond pas.");
      return;
    }

    await onSubmit({
      currentPassword,
      newPassword,
      confirmPassword,
    });
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-60 flex items-center justify-center bg-[#0b1430]/45 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl border border-[#dbe5f6] bg-white p-5 shadow-[0_20px_50px_rgba(15,36,77,0.22)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          >
            <h3 className="text-lg font-bold text-[#0f2147]">
              Modifier le mot de passe
            </h3>
            <p className="mt-1 text-sm text-[#6a7da5]">
              Confirmez votre mot de passe actuel puis choisissez un nouveau mot
              de passe securise.
            </p>

            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#445b86]">
                  Mot de passe actuel
                </span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d4e0f3] bg-[#f7faff] px-3 text-sm text-[#233759]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#445b86]">
                  Nouveau mot de passe
                </span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d4e0f3] bg-[#f7faff] px-3 text-sm text-[#233759]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-[#445b86]">
                  Confirmer le mot de passe
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d4e0f3] bg-[#f7faff] px-3 text-sm text-[#233759]"
                />
              </label>
            </div>

            {validationError || errorMessage ? (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {validationError || errorMessage}
              </p>
            ) : null}

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="inline-flex h-9 items-center rounded-lg border border-[#c8d7ef] bg-white px-4 text-[13px] font-semibold text-[#3a5384] disabled:opacity-70"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  void handleSubmit();
                }}
                className="inline-flex h-9 items-center rounded-lg bg-[#1c5fd4] px-4 text-[13px] font-semibold text-white hover:bg-[#184fb2] disabled:cursor-wait disabled:opacity-70"
              >
                {submitting ? "Mise a jour..." : "Enregistrer"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
