  "use client";

  import { type ReactNode, useEffect, useState } from "react";
  import type {
    DistrictOption,
    SaveStatus,
    UserProfile,
  } from "../hooks/useProfile";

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

  function Field({
    label,
    icon,
    children,
  }: {
    label: string;
    icon: ReactNode;
    children: ReactNode;
  }) {
    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-gray-800">{label}</label>
        <div className="flex items-center gap-2.5 border border-gray-200 rounded-xl px-3.5 py-2.5 bg-gray-100 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
          <span className="text-[rgba(76,102,154,1)] shrink-0">{icon}</span>
          {children}
        </div>
      </div>
    );
  }

  const PersonIcon = (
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
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );

  const EmailIcon = (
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
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );

  const PhoneIcon = (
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
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );

  const HomeIcon = (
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
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );

  const DistrictIcon = (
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
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  );

  const DelegationIcon = (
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
        d="M8 10h.01M12 10h.01M16 10h.01M9 16h6M4 6h16M4 18h16M5 6v12M19 6v12"
      />
    </svg>
  );

  const PostalIcon = (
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
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
      />
    </svg>
  );

  const SaveIcon = (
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
        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
      />
    </svg>
  );

  export default function ProfileForm({
    profile,
    loading,
    districts,
    locationsLoading,
    saveStatus,
    saveError,
    onSave,
    onCancel,
  }: ProfileFormProps) {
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

    const selectedDistrict =
      districts.find((district) => String(district.id) === districtId) ?? null;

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
      return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <div className="grid grid-cols-2 gap-5">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className={`h-14 bg-gray-100 rounded-xl animate-pulse ${
                  index === 4 ? "col-span-2" : ""
                }`}
              />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Nom" icon={PersonIcon}>
            <input
              type="text"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              placeholder="Votre nom"
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>

          <Field label="Prenom" icon={PersonIcon}>
            <input
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder="Votre prenom"
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>

          <Field label="Adresse Email" icon={EmailIcon}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Votre adresse email"
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>

          <Field label="Numero de telephone" icon={PhoneIcon}>
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+216 XX XXX XXX"
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>

          <div className="md:col-span-2">
            <Field label="Adresse complete" icon={HomeIcon}>
              <input
                type="text"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Rue, numero, appartement..."
                className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
              />
            </Field>
          </div>

          <Field label="Gouvernorat" icon={DistrictIcon}>
            <select
              value={districtId}
              onChange={(event) => handleDistrictChange(event.target.value)}
              disabled={locationsLoading}
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent appearance-none border-none focus:ring-0 cursor-pointer disabled:text-gray-400 pr-6"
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
          </Field>

          <Field label="Ville / Delegation" icon={DelegationIcon}>
            <select
              value={delegationId}
              onChange={(event) => setDelegationId(event.target.value)}
              disabled={locationsLoading || !selectedDistrict}
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent appearance-none border-none focus:ring-0 cursor-pointer disabled:text-gray-400 pr-6"
            >
              <option value="">
                {locationsLoading
                  ? "Chargement..."
                  : selectedDistrict
                    ? "Aucune delegation"
                    : "Choisissez un gouvernorat"}
              </option>
              {selectedDistrict?.delegations.map((delegation) => (
                <option key={delegation.id} value={delegation.id}>
                  {delegation.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Code Postal" icon={PostalIcon}>
            <input
              type="text"
              value={postalCode}
              onChange={(event) => setPostalCode(event.target.value)}
              placeholder="1001"
              className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
            />
          </Field>
        </div>

        {saveError && <p className="mt-4 text-sm text-red-500">{saveError}</p>}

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
