"use client";

import { Suspense } from "react";
import { useProfile } from "./hooks/useProfile";
import ProfileSidebar from "./components/ProfileSidebar";
import AvatarUploader from "./components/AvatarUploader";
import ProfileForm from "./components/ProfileForm";

function ProfilePageInner() {
  const {
    profile,
    loading,
    districts,
    locationsLoading,
    saveStatus,
    saveError,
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

  return (
    <div className="flex gap-6 items-start">
      {/* Sidebar */}
      <ProfileSidebar profile={profile} loading={loading} />

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
          Informations Personnelles
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Gérez vos informations personnelles et vos préférences de contact.
        </p>

        <div className="flex flex-col gap-5">
          <AvatarUploader
            avatar={profile?.avatar}
            name={profile?.names || profile?.username || ""}
            onUpload={uploadAvatar}
            onRemove={removeAvatar}
          />

          <ProfileForm
            profile={profile}
            loading={loading}
            districts={districts}
            locationsLoading={locationsLoading}
            saveStatus={saveStatus}
            saveError={saveError}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      </main>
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