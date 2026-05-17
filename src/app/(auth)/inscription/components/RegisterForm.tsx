"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  getFacebookOAuthUrlAction,
  getGoogleOAuthUrlAction,
  registerAction,
} from "@/app/(auth)/actions";
import { useNavigationProgress } from "@/providers/navigation-progress-provider";

/* Solid filled SVG icons for form fields */
const UserIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
      clipRule="evenodd"
    />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
    <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z"
      clipRule="evenodd"
    />
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
      clipRule="evenodd"
    />
  </svg>
);

const LockIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z"
      clipRule="evenodd"
    />
  </svg>
);

const EyeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    <path
      fillRule="evenodd"
      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z"
      clipRule="evenodd"
    />
  </svg>
);

const EyeOffIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM22.676 12.553a11.249 11.249 0 01-2.631 4.31l-3.099-3.099a5.25 5.25 0 00-6.71-6.71L7.759 4.577a11.217 11.217 0 014.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113z" />
    <path d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0115.75 12zM12.53 15.713l-4.243-4.244a3.75 3.75 0 004.244 4.243z" />
    <path d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 00-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 016.75 12z" />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M12.53 16.28a.75.75 0 01-1.06 0l-6-6a.75.75 0 111.06-1.06L12 14.69l5.47-5.47a.75.75 0 111.06 1.06l-6 6z"
      clipRule="evenodd"
    />
  </svg>
);

const ShieldIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M12.516 2.17a1.5 1.5 0 00-1.032 0L4.734 4.6A1.5 1.5 0 003.75 6v5.25c0 5.13 3.248 8.95 7.75 10.491a1.5 1.5 0 00.98 0c4.501-1.541 7.75-5.36 7.75-10.491V6a1.5 1.5 0 00-.984-1.4L12.516 2.17z"
      clipRule="evenodd"
    />
  </svg>
);

const HeadphonesIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path
      fillRule="evenodd"
      d="M12 3.75A8.25 8.25 0 003.75 12v4.5A2.25 2.25 0 006 18.75h1.5A2.25 2.25 0 009.75 16.5v-3A2.25 2.25 0 007.5 11.25h-2.2a6.75 6.75 0 0113.4 0H16.5a2.25 2.25 0 00-2.25 2.25v3a2.25 2.25 0 002.25 2.25H18A2.25 2.25 0 0020.25 16.5V12A8.25 8.25 0 0012 3.75z"
      clipRule="evenodd"
    />
  </svg>
);

const tunisianCities = [
  "Tunis",
  "Sfax",
  "Sousse",
  "Kairouan",
  "Bizerte",
  "Gabès",
  "Ariana",
  "Gafsa",
  "Monastir",
  "Ben Arous",
  "Kasserine",
  "Médenine",
  "Nabeul",
  "Tataouine",
  "Béja",
  "Jendouba",
  "Mahdia",
  "Sidi Bouzid",
  "Tozeur",
  "Siliana",
  "Kébili",
  "Manouba",
  "Zaghouan",
  "Le Kef",
];

type UserType = "client" | "artisan";
const REFERRAL_STORAGE_KEY = "siana_referral_code";

function sanitizeReferralCode(value: string | null | undefined) {
  return (value ?? "").trim().toUpperCase();
}

export default function RegisterForm() {
  const router = useRouter();
  const { start, done } = useNavigationProgress();
  const searchParams = useSearchParams();
  const referralFromUrl = useMemo(() => {
    return sanitizeReferralCode(
      searchParams.get("ref") ?? searchParams.get("referral"),
    );
  }, [searchParams]);
  const [userType, setUserType] = useState<UserType>("client");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(false);

  useEffect(() => {
    if (referralFromUrl) {
      localStorage.setItem(REFERRAL_STORAGE_KEY, referralFromUrl);
      setReferralCode(referralFromUrl);
      return;
    }

    const referralFromStorage = sanitizeReferralCode(
      localStorage.getItem(REFERRAL_STORAGE_KEY),
    );
    if (referralFromStorage) {
      setReferralCode(referralFromStorage);
    }
  }, [referralFromUrl]);

  const getRedirectTarget = () => {
    const redirectFromQuery =
      new URLSearchParams(window.location.search).get("redirect") ?? "/";
    return redirectFromQuery.startsWith("/") &&
      !redirectFromQuery.startsWith("//")
      ? redirectFromQuery
      : "/";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    start();
    setLoading(true);

    try {
      const result = await registerAction(
        fullName,
        email,
        password,
        referralCode,
      );

      if (!result.success) {
        setError(result.message);
        done();
        return;
      }

      if (referralCode) {
        localStorage.removeItem(REFERRAL_STORAGE_KEY);
      }

      // Registration successful — redirect to login
      router.push("/login?registered=true");
    } catch {
      setError("Erreur de connexion au serveur");
      done();
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    setSocialLoading(true);
    start();

    try {
      const redirectTo = getRedirectTarget();
      const result = await getGoogleOAuthUrlAction(
        redirectTo,
        referralCode || undefined,
      );

      if (result.success && result.data?.url) {
        window.location.href = result.data.url;
        return;
      }

      setError(result.message || "Impossible de continuer avec Google.");
      done();
    } catch {
      setError("Erreur de connexion au serveur");
      done();
    } finally {
      setSocialLoading(false);
    }
  };

  const handleFacebookSignup = async () => {
    setError("");
    setSocialLoading(true);
    start();

    try {
      const redirectTo = getRedirectTarget();
      const result = await getFacebookOAuthUrlAction(
        redirectTo,
        referralCode || undefined,
      );

      if (result.success && result.data?.url) {
        window.location.href = result.data.url;
        return;
      }

      setError(result.message || "Impossible de continuer avec Facebook.");
      done();
    } catch {
      setError("Erreur de connexion au serveur");
      done();
    } finally {
      setSocialLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-6 py-4">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Créer un compte Siana Pro
        </h1>
        <p className="text-[#c2842a]">
          Rejoignez la première plateforme de maintenance en Tunisie.
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {/* User Type Tabs */}
        <div className="flex rounded-lg border border-gray-200 mb-5 overflow-hidden">
          <button
            type="button"
            onClick={() => setUserType("client")}
            className={`flex-1 py-3 text-sm font-semibold transition-colors cursor-pointer ${
              userType === "client"
                ? "bg-white text-orange-500 border-r border-gray-200"
                : "bg-gray-50 text-gray-500 border-r border-gray-200 hover:text-gray-700"
            }`}
          >
            Je suis un Client
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 animate-stagger">
          {/* Full Name */}
          <div className="stagger-item">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Nom complet
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c2842a]" />
              <input
                type="text"
                placeholder="Entrez votre nom et prénom"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div className="stagger-item">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Adresse e-mail
            </label>
            <div className="relative">
              <MailIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c2842a]" />
              <input
                type="email"
                placeholder="exemple@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="stagger-item">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Numéro de téléphone
            </label>
            <div className="relative">
              <PhoneIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c2842a]" />
              <input
                type="tel"
                placeholder="+216--------"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* City Dropdown */}
          <div className="stagger-item">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ville
            </label>
            <div className="relative">
              <MapPinIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c2842a] z-10" />
              <button
                type="button"
                onClick={() => setCityOpen(!cityOpen)}
                className="w-full pl-11 pr-10 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-left text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white transition-all cursor-pointer"
              >
                <span className={city ? "text-gray-900" : "text-gray-400"}>
                  {city || "Sélectionnez votre ville"}
                </span>
              </button>
              <ChevronDownIcon
                className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-transform ${
                  cityOpen ? "rotate-180" : ""
                }`}
              />
              {cityOpen && (
                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                  {tunisianCities.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setCity(c);
                        setCityOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-500 transition-colors cursor-pointer ${
                        city === c
                          ? "bg-orange-50 text-orange-500 font-medium"
                          : "text-gray-700"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Password */}
          <div className="stagger-item">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Mot de passe
            </label>
            <div className="relative">
              <LockIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#c2842a]" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeIcon className="w-5 h-5" />
                ) : (
                  <EyeOffIcon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-2.5 pt-1 stagger-item">
            <input
              type="checkbox"
              id="terms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded-md border-gray-300 text-orange-500 focus:ring-orange-500 accent-orange-500"
            />
            <label
              htmlFor="terms"
              className="text-sm text-[#c2842a] leading-snug"
            >
              J&apos;accepte les{" "}
              <Link
                href="/conditions"
                className="text-orange-500 font-medium hover:text-orange-600 transition-colors"
              >
                conditions d&apos;utilisation
              </Link>{" "}
              et la politique de confidentialité de Siana Pro.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed pop stagger-item"
          >
            {loading ? "Création..." : "Créer mon compte"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-sm text-gray-400">Ou continuer avec</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={socialLoading}
            className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm font-medium text-gray-700">Google</span>
          </button>

          <button
            type="button"
            onClick={handleFacebookSignup}
            disabled={socialLoading}
            className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Facebook</span>
          </button>
        </div>

        {/* Login Link */}
        <p className="text-center text-sm text-[#c2842a] mt-4">
          Vous avez déjà un compte ?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#c2842a] underline hover:text-orange-500 transition-colors"
          >
            Se connecter
          </Link>
        </p>
      </div>

      {/* Footer Trust Badges */}
      <div className="flex items-center justify-center gap-8 mt-4 text-gray-400">
        <div className="flex items-center gap-2">
          <ShieldIcon className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-wide uppercase">
            100% Sécurisé
          </span>
        </div>
        <div className="flex items-center gap-2">
          <HeadphonesIcon className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-wide uppercase">
            Support 24/7
          </span>
        </div>
      </div>
    </div>
  );
}
