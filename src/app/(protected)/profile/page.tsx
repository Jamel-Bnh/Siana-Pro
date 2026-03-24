"use client";

import { Suspense } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { useProfile } from "./hooks/useProfile";
import ProfileNavBar    from "./components/ProfileNavBar";
import ProfileSidebar   from "./components/ProfileSidebar";
import AvatarUploader   from "./components/AvatarUploader";
import ProfileForm      from "./components/ProfileForm";

function ProfilePageInner() {
  const router = useRouter();
  const {
    profile,
    loading,
    saveStatus,
    saveError,
    updateProfile,
    uploadAvatar,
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
    avatar: string;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
  }) {
    updateProfile({
      names: payload.names,
      phone: payload.phone,
      address: payload.address,
      city: payload.city,
      postal_code: payload.postal_code,
    });
  }

  function handleCancel() {
    // Reset by re-fetching — simplest approach is a page reload or
    // you can lift state and reset manually. Here we just navigate back.
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <ProfileNavBar profile={profile} onLogout={handleLogout} />

      <div className="flex-1 w-full px-6 lg:px-10 py-8">
        <div className="flex gap-6 items-start max-w-7xl mx-auto">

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
              {/* Avatar section */}
              <AvatarUploader
                avatar={profile?.avatar}
                name={profile?.names || profile?.username || ""}
                onUpload={uploadAvatar}
                onAvatarChange={handleAvatarChange}
                onRemove={handleAvatarRemove}
              />

              {/* Form section */}
              <ProfileForm
                profile={profile}
                loading={loading}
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
