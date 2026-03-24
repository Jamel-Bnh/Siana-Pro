"use client";

import { useEffect, useState } from "react";
import type { UserProfile } from "../hooks/useProfile";
import type { SaveStatus } from "../hooks/useProfile";

interface ProfileFormProps {
  profile: UserProfile | null;
  loading: boolean;
  saveStatus: SaveStatus;
  saveError: string | null;
  onSave: (payload: {
    names: string;
    avatar: string;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
  }) => void;
  onCancel: () => void;
}

// Split "Prénom Nom" → { firstName, lastName }
function splitNames(names: string) {
  const parts = names.trim().split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  const [first, ...rest] = parts;
  return { firstName: first, lastName: rest.join(" ") };
}

// ── Field wrapper ─────────────────────────────────────────────────────────────
function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-800">{label}</label>
      <div className="flex items-center gap-2.5 border border-gray-200 rounded-xl px-3.5 py-2.5 bg-white focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
        <span className="text-gray-400 shrink-0">{icon}</span>
        {children}
      </div>
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────
const PersonIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const EmailIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const PhoneIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const HomeIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const CityIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);
const PostalIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);
const SaveIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
  </svg>
);

const TUNISIAN_CITIES = [
  "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan",
  "Bizerte", "Béja", "Jendouba", "Le Kef", "Siliana", "Sousse",
  "Monastir", "Mahdia", "Sfax", "Kairouan", "Kasserine", "Sidi Bouzid",
  "Gabès", "Mednine", "Tataouine", "Gafsa", "Tozeur", "Kébili",
];

export default function ProfileForm({
  profile,
  loading,
  saveStatus,
  saveError,
  onSave,
  onCancel,
}: ProfileFormProps) {
  const { firstName: initFirst, lastName: initLast } = splitNames(profile?.names ?? "");

  const [firstName, setFirstName] = useState(initFirst);
  const [lastName,  setLastName]  = useState(initLast);
  const [phone,      setPhone]      = useState(profile?.phone ?? "");
  const [address,    setAddress]    = useState(profile?.address ?? "");
  const [city,       setCity]       = useState(profile?.city || "Tunis");
  const [postalCode, setPostalCode] = useState(profile?.postal_code ?? "");

  // Sync when profile loads
  useEffect(() => {
    if (!profile) return;
    const { firstName: f, lastName: l } = splitNames(profile.names ?? "");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFirstName(f);
    setLastName(l);
    setPhone(profile.phone ?? "");
    setAddress(profile.address ?? "");
    setCity(profile.city || "Tunis");
    setPostalCode(profile.postal_code ?? "");
  }, [profile]);

  function handleSubmit() {
    const names = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    onSave({
      names,
      avatar: profile?.avatar ?? "",
      phone: phone.trim(),
      address: address.trim(),
      city,
      postal_code: postalCode.trim(),
    });
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        <div className="grid grid-cols-2 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`h-14 bg-gray-100 rounded-xl animate-pulse ${i === 4 ? "col-span-2" : ""}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Nom — saved to backend */}
        <Field label="Nom" icon={PersonIcon}>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Votre nom"
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
          />
        </Field>

        {/* Prénom — saved to backend */}
        <Field label="Prénom" icon={PersonIcon}>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Votre prénom"
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
          />
        </Field>

        {/* Email — read-only (not editable via this endpoint) */}
        <Field label="Adresse Email" icon={EmailIcon}>
          <input
            type="email"
            value={profile?.email ?? ""}
            readOnly
            className="flex-1 text-sm text-gray-500 outline-none bg-transparent cursor-default"
          />
        </Field>

        {/* Phone — saved to backend */}
        <Field label="Numéro de téléphone" icon={PhoneIcon}>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+216 XX XXX XXX"
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
          />
        </Field>

        {/* Address — saved to backend */}
        <div className="md:col-span-2">
          <Field label="Adresse Complète" icon={HomeIcon}>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rue, numéro, appartement..."
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>
        </div>

        {/* City — saved to backend */}
        <Field label="Ville" icon={CityIcon}>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent cursor-pointer"
          >
            {TUNISIAN_CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <svg className="w-4 h-4 text-gray-400 shrink-0 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Field>

        {/* Postal code — saved to backend */}
        <Field label="Code Postal" icon={PostalIcon}>
          <input
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="1001"
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
          />
        </Field>
      </div>

      {/* Error message */}
      {saveError && (
        <p className="mt-4 text-sm text-red-500">{saveError}</p>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-8 pt-5 border-t border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Annuler
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={saveStatus === "saving"}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          {saveStatus === "saving" ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Enregistrement...
            </>
          ) : saveStatus === "success" ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Enregistré !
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
