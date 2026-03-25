"use client";

import { Suspense } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { useProfile } from "./hooks/useProfile";
import ProfileNavBar from "./components/ProfileNavBar";
import ProfileSidebar from "./components/ProfileSidebar";
import AvatarUploader from "./components/AvatarUploader";
import ProfileForm from "./components/ProfileForm";

function ProfilePageInner() {
  const router = useRouter();
  const {
    profile,
    loading,
    districts,
    locationsLoading,
    unreadCount,
    saveStatus,
    saveError,
    updateProfile,
    uploadAvatar,
    refetchProfile,
  } = useProfile();

  async function handleLogout() {
    try {
      await apiClient.post("/api/auth/logout", { body: {} });
    } catch {
      // ignore
    }
    router.push("/login");
  }

  function handleAvatarChange(url: string) {
    updateProfile({ avatar: url });
  }

  function handleAvatarRemove() {
    updateProfile({ avatar: "" });
  }

  function handleSave(payload: {
    names: string;
    phone: string;
    address: string;
    postal_code: string;
    delegation_id: number;
  }) {
    updateProfile({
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
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <ProfileNavBar
        profile={profile}
        unreadCount={unreadCount}
        onLogout={handleLogout}
      />

      <div className="flex-1 w-full px-6 lg:px-10 py-8">
        <div className="flex gap-6 items-start max-w-7xl mx-auto">
          <ProfileSidebar profile={profile} loading={loading} />

          <main className="flex-1 min-w-0">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
              Informations Personnelles
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              Gerez vos informations personnelles et vos preferences de contact.
            </p>

            <div className="flex flex-col gap-5">
              <AvatarUploader
                avatar={profile?.avatar}
                name={profile?.names || profile?.username || ""}
                onUpload={uploadAvatar}
                onAvatarChange={handleAvatarChange}
                onRemove={handleAvatarRemove}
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
