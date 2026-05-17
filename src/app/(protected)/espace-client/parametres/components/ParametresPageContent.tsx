"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Shield } from "lucide-react";

import { logoutAction } from "@/app/(auth)/actions";
import { useNavigationProgress } from "@/providers/navigation-progress-provider";
import { useParametres } from "../hooks/useParametres";
import ParametresPageSkeleton from "./ParametresPageSkeleton";
import AccountSecurityCard from "./cards/AccountSecurityCard";
import DangerZoneCard from "./cards/DangerZoneCard";
import NotificationPreferencesCard from "./cards/NotificationPreferencesCard";
import RegionalDisplayCard from "./cards/RegionalDisplayCard";
import SubscriptionCard from "./cards/SubscriptionCard";
import PasswordChangeModal from "./modals/PasswordChangeModal";

export default function ParametresPageContent() {
  const router = useRouter();
  const { start, done } = useNavigationProgress();
  const shouldReduceMotion = useReducedMotion();

  const {
    profile,
    loading,
    error,
    savingSettings,
    updatingPassword,
    deletingAccount,
    notifications,
    currency,
    timezone,
    twoFactorEnabled,
    setCurrency,
    setTimezone,
    setTwoFactorEnabled,
    toggleNotification,
    saveSettings,
    changePassword,
    deleteAccount,
    locationLabel,
    planName,
    latestConnectionLabel,
    notificationEvents,
  } = useParametres();

  // feedback state removed, handled by toast
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  async function handleSaveSettings() {
    try {
      await saveSettings();
      toast.success("Parametres enregistres avec succes.");
    } catch (saveError) {
      toast.error(
        saveError instanceof Error
          ? saveError.message
          : "Impossible de synchroniser les reglages.",
      );
    }
  }

  async function handlePasswordSubmit(payload: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) {
    setPasswordError(null);

    try {
      await changePassword(payload);
      setPasswordModalOpen(false);
      toast.success("Mot de passe modifie avec succes.");
    } catch (changeError) {
      const msg =
        changeError instanceof Error
          ? changeError.message
          : "Impossible de modifier le mot de passe.";
      setPasswordError(msg);
      toast.error(msg);
    }
  }

  async function handleDeleteAccount() {
    const userConfirmed = window.confirm(
      "Voulez-vous vraiment supprimer votre compte ? Cette action est irreversible.",
    );

    if (!userConfirmed) {
      return;
    }

    const confirmText = window.prompt(
      "Tapez SUPPRIMER pour confirmer la suppression definitive de votre compte.",
    );

    if (confirmText !== "SUPPRIMER") {
      toast.error("Confirmation invalide. Suppression annulee.");
      return;
    }

    try {
      start();
      await deleteAccount();
      await logoutAction();
      router.replace("/login");
      router.refresh();
    } catch (deleteError) {
      done();
      toast.error(
        deleteError instanceof Error
          ? deleteError.message
          : "Impossible de supprimer le compte.",
      );
    }
  }

  if (loading) {
    return <ParametresPageSkeleton />;
  }

  const profileLabel = profile?.username || "client";
  const statusLabel = profile?.status
    ? `Statut compte: ${profile.status}`
    : "Valide jusqu'au 12/2024";

  const fadeTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.26, ease: "easeOut" as const };

  return (
    <section className="min-h-[72vh] overflow-hidden rounded-2xl bg-[#eef3fb] px-5 py-6 lg:px-7">
      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition}
      >
        <div className="mb-5">
          <h1 className="text-3xl font-extrabold leading-tight text-[#1f3d7a] sm:text-4xl">
            Parametres du compte
          </h1>
          <p className="mt-1 text-[14px] text-[#5f739b]">
            Gerez votre securite, vos preferences de notification et vos
            parametres linguistiques.
          </p>
        </div>

        {/* Feedback and error messages now shown via toast */}
        {null}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? fadeTransition
                  : { ...fadeTransition, delay: 0.04 }
              }
            >
              <AccountSecurityCard
                loading={loading}
                profileLabel={profileLabel}
                locationLabel={locationLabel}
                latestConnectionLabel={latestConnectionLabel}
                twoFactorEnabled={twoFactorEnabled}
                onToggleTwoFactor={() => setTwoFactorEnabled(!twoFactorEnabled)}
                onOpenPasswordModal={() => {
                  setPasswordError(null);
                  setPasswordModalOpen(true);
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? fadeTransition
                  : { ...fadeTransition, delay: 0.08 }
              }
            >
              <NotificationPreferencesCard
                notifications={notifications}
                notificationEvents={notificationEvents}
                onToggle={toggleNotification}
              />
            </motion.div>
          </div>

          <aside className="space-y-4">
            <motion.div
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? fadeTransition
                  : { ...fadeTransition, delay: 0.12 }
              }
            >
              <RegionalDisplayCard
                currency={currency}
                timezone={timezone}
                onCurrencyChange={setCurrency}
                onTimezoneChange={setTimezone}
                onSave={handleSaveSettings}
                saving={savingSettings}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? fadeTransition
                  : { ...fadeTransition, delay: 0.16 }
              }
            >
              <SubscriptionCard planName={planName} statusLabel={statusLabel} />
            </motion.div>

            <motion.div
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? fadeTransition
                  : { ...fadeTransition, delay: 0.2 }
              }
            >
              <DangerZoneCard
                deleting={deletingAccount}
                onDelete={handleDeleteAccount}
              />
            </motion.div>
          </aside>
        </div>

        <motion.div
          className="mt-6 hidden items-center justify-center gap-2 text-xs text-[#8aa3cf] xl:flex"
          initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={
            shouldReduceMotion
              ? fadeTransition
              : { ...fadeTransition, delay: 0.22 }
          }
        >
          <Shield className="h-3.5 w-3.5" />
          <span>Parametres proteges et synchronises avec votre session.</span>
        </motion.div>
      </motion.div>

      <PasswordChangeModal
        open={passwordModalOpen}
        submitting={updatingPassword}
        errorMessage={passwordError}
        onClose={() => {
          if (updatingPassword) {
            return;
          }
          setPasswordModalOpen(false);
          setPasswordError(null);
        }}
        onSubmit={handlePasswordSubmit}
      />
    </section>
  );
}
