"use client";

import { useProfile } from "@/app/(protected)/profile/hooks/useProfile";
import AvatarUploader from "@/app/(protected)/profile/components/AvatarUploader";
import ProfileForm from "@/app/(protected)/profile/components/ProfileForm";

export default function ProfilePageContent() {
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
    <section className="min-h-[72vh] px-4 pb-20 pt-2 sm:px-6 lg:px-0">
      <h1 className="text-2xl font-bold text-[#1f3d7a] sm:text-3xl">
        Informations personnelles
      </h1>
      <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5f739b]">
        Gerez vos informations personnelles et vos preferences de contact.
      </p>

      <div className="mt-5 sm:mt-6">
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
      </div>
    </section>
  );
}
