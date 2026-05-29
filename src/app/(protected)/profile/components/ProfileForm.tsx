"use client";

import { useEffect, useState } from "react";
import type {
  DistrictOption,
  SaveStatus,
  UserProfile,
} from "../hooks/useProfile";

import ProfileFormField from "./ProfileForm/ProfileFormField";
import ProfileFormSkeleton from "./ProfileForm/ProfileFormSkeleton";
import {
  DistrictIcon,
  EmailIcon,
  HomeIcon,
  PersonIcon,
  PhoneIcon,
  PostalIcon,
  SaveIcon,
} from "./ProfileForm/ProfileFormIcons";

interface ProfileFormProps {
  profile: UserProfile | null;
  loading: boolean;
  districts: DistrictOption[];
  locationsLoading: boolean;
  saveStatus: SaveStatus;
  saveError: string | null;
  onSave: (payload: {
    email: string;
    names: string;
    phone: string;
    address: string;
    postal_code: string;
    delegation_id: number;
  }) => void;
  onCancel: () => void;
}

function splitNames(names: string) {
  const parts = names.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  const [first, ...rest] = parts;
  return { firstName: first, lastName: rest.join(" ") };
}

function findDistrictIdForDelegation(
  options: DistrictOption[],
  delegationId: number | null | undefined,
) {
  if (!delegationId) return "";
  const district = options.find((item) =>
    item.delegations.some((delegation) => delegation.id === delegationId),
  );
  return district ? String(district.id) : "";
}

export default function ProfileForm({
  profile,
  loading,
  districts,
  locationsLoading,
  saveStatus,
  saveError,
  onSave,
  onCancel,
  avatarSection,
}: ProfileFormProps & { avatarSection?: React.ReactNode }) {
  const { firstName: initFirst, lastName: initLast } = splitNames(
    profile?.names ?? "",
  );

  const [firstName, setFirstName] = useState(initFirst);
  const [lastName, setLastName] = useState(initLast);
  const [email, setEmail] = useState(profile?.email ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [address, setAddress] = useState(profile?.address ?? "");
  const [postalCode, setPostalCode] = useState(profile?.postal_code ?? "");
  const [districtId, setDistrictId] = useState(
    profile?.delegation?.district?.id
      ? String(profile.delegation.district.id)
      : "",
  );
  const [delegationId, setDelegationId] = useState(
    profile?.delegation_id ? String(profile.delegation_id) : "",
  );

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!profile) return;
    const { firstName: nextFirst, lastName: nextLast } = splitNames(
      profile.names ?? "",
    );
    setFirstName(nextFirst);
    setLastName(nextLast);
    setEmail(profile.email ?? "");
    setPhone(profile.phone ?? "");
    setAddress(profile.address ?? "");
    setPostalCode(profile.postal_code ?? "");
    setDistrictId(
      profile.delegation?.district?.id
        ? String(profile.delegation.district.id)
        : "",
    );
    setDelegationId(profile.delegation_id ? String(profile.delegation_id) : "");
  }, [profile]);

  useEffect(() => {
    if (!profile?.delegation_id || districtId) return;
    const nextDistrictId = findDistrictIdForDelegation(
      districts,
      profile.delegation_id,
    );
    if (nextDistrictId) {
      setDistrictId(nextDistrictId);
      setDelegationId(String(profile.delegation_id));
    }
  }, [districtId, districts, profile?.delegation_id]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function handleDistrictChange(nextDistrictId: string) {
    setDistrictId(nextDistrictId);
    if (!nextDistrictId) {
      setDelegationId("");
      return;
    }

    const nextDistrict = districts.find(
      (district) => String(district.id) === nextDistrictId,
    );
    if (!nextDistrict) {
      setDelegationId("");
      return;
    }

    const delegationStillValid = nextDistrict.delegations.some(
      (delegation) => String(delegation.id) === delegationId,
    );
    if (!delegationStillValid) {
      setDelegationId("");
    }
  }

  function handleSubmit() {
    const names = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    onSave({
      email: email.trim(),
      names,
      phone: phone.trim(),
      address: address.trim(),
      postal_code: postalCode.trim(),
      delegation_id: delegationId ? Number(delegationId) : 0,
    });
  }

  if (loading) {
    return <ProfileFormSkeleton />;
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
      {/* Avatar Section */}
      {avatarSection && <div className="mb-6 sm:mb-8">{avatarSection}</div>}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
        <ProfileFormField label="Nom" icon={PersonIcon}>
          <input
            type="text"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            placeholder="Votre nom"
            className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </ProfileFormField>

        <ProfileFormField label="Prénom" icon={PersonIcon}>
          <input
            type="text"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            placeholder="Votre prenom"
            className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </ProfileFormField>

        <ProfileFormField label="Adresse Email" icon={EmailIcon}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Votre adresse email"
            className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </ProfileFormField>

        <ProfileFormField label="Numéro de téléphone" icon={PhoneIcon}>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+216 XX XXX XXX"
            className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </ProfileFormField>

        <div className="md:col-span-2">
          <ProfileFormField label="Adresse Complète" icon={HomeIcon}>
            <input
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Rue, numero, appartement..."
              className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </ProfileFormField>
        </div>

        <ProfileFormField label="Ville" icon={DistrictIcon}>
          <select
            value={districtId}
            onChange={(event) => handleDistrictChange(event.target.value)}
            disabled={locationsLoading}
            className="w-full flex-1 cursor-pointer appearance-none border-none bg-transparent pr-6 text-sm text-gray-800 outline-none focus:ring-0 disabled:text-gray-400"
          >
            <option value="">
              {locationsLoading ? "Chargement..." : "Aucun gouvernorat"}
            </option>
            {districts.map((district) => (
              <option key={district.id} value={district.id}>
                {district.name}
              </option>
            ))}
          </select>
          <svg
            className="w-4 h-4 text-blue-500 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </ProfileFormField>

        <ProfileFormField label="Code Postal" icon={PostalIcon}>
          <input
            type="text"
            value={postalCode}
            onChange={(event) => setPostalCode(event.target.value)}
            placeholder="1001"
            className="w-full flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
          />
        </ProfileFormField>
      </div>

      {saveError && <p className="mt-4 text-sm text-red-500">{saveError}</p>}

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="text-sm font-semibold text-blue-600 hover:underline sm:px-0"
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={saveStatus === "saving"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400 sm:w-auto"
        >
          {saveStatus === "saving" ? (
            <>
              <svg
                className="w-4 h-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Enregistrement...
            </>
          ) : saveStatus === "success" ? (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Enregistre !
            </>
          ) : (
            <>
              {SaveIcon}
              Enregistrer les modifications
            </>
          )}
        </button>
      </div>
    </div>
  );
}
