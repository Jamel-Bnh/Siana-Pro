"use client";

import { Suspense } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "./hooks/useProfile";
import ProfileNavBar from "./components/ProfileNavBar";
import ProfileSidebar from "./components/ProfileSidebar";
import AvatarUploader from "./components/AvatarUploader";
import ProfileForm from "./components/ProfileForm";
import { logoutAction } from "@/app/(auth)/actions";

function ProfilePageInner() {
  const router = useRouter();
  const {
    profile,
    loading,
    districts,
    locationsLoading,
    saveStatus,
    saveError,
    unreadCount,
    updateProfile,
    uploadAvatar,
    removeAvatar,
    refetchProfile,
  } = useProfile();

  function handleSave(payload: {
    email: string;
    names: string;
    phone: string;
    address: string;
    postal_code: string;
    delegation_id: number;
  }) {
    void updateProfile({
      email: payload.email,
      names: payload.names,
      phone: payload.phone,
      address: payload.address,
      postal_code: payload.postal_code,
      delegation_id: payload.delegation_id,
    });
  }

  function handleCancel() {
    void refetchProfile();
  }

  async function handleLogout() {
    await logoutAction();
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <ProfileNavBar
        profile={profile}
        unreadCount={unreadCount}
        onLogout={handleLogout}
      />

      <div className="flex gap-8 items-start max-w-350 mx-auto px-4 lg:px-8 py-6">
        {/* Sidebar */}
        <ProfileSidebar profile={profile} loading={loading} />

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Informations Personnelles
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            Gérez vos informations personnelles et vos préférences de contact.
          </p>

          <ProfileForm
            profile={profile}
            loading={loading}
            districts={districts}
            locationsLoading={locationsLoading}
            saveStatus={saveStatus}
            saveError={saveError}
            onSave={handleSave}
            onCancel={handleCancel}
            avatarSection={
              <AvatarUploader
                avatar={profile?.avatar}
                name={profile?.names || profile?.username || ""}
                onUpload={uploadAvatar}
                onRemove={removeAvatar}
              />
            }
          />
        </main>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense>
      <ProfilePageInner />
    </Suspense>
  );
}