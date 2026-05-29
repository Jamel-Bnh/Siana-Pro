"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { apiResetPassword } from "@/lib/auth-api";

export default function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setError("Le lien de réinitialisation est invalide ou expiré.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await apiResetPassword(token, password);
      if (res.ok) {
        setSuccess(true);
      } else {
        setError("Une erreur est survenue lors de la réinitialisation.");
      }
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-[#101828]">
          Mot de passe réinitialisé
        </h1>
        <p className="mt-4 text-[#475467]">
          Votre mot de passe a été mis à jour avec succès. Vous pouvez
          maintenant vous connecter avec votre nouveau mot de passe.
        </p>

        <div className="mt-8">
          <Link
            href="/login"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
          >
            Aller à la connexion
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#101828]">
        Réinitialiser votre mot de passe
      </h1>
      <p className="mt-4 text-[#475467]">
        Veuillez entrer votre nouveau mot de passe ci-dessous.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-[#d9e3f4] bg-white p-6 shadow-sm space-y-4"
      >
        {!token && (
          <div className="p-3 rounded-lg bg-yellow-50 text-yellow-800 text-sm">
            Attention : Aucun token détecté dans l&apos;URL. Le lien est
            invalide.
          </div>
        )}

        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Nouveau mot de passe
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            disabled={loading || !token}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Confirmer le mot de passe
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            disabled={loading || !token}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !password || !confirmPassword || !token}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Mise à jour..." : "Mettre à jour le mot de passe"}
        </button>
      </form>

      <div className="mt-8">
        <Link
          href="/login"
          className="text-sm font-semibold text-[#1f4fbf] hover:text-[#18398e] transition-colors"
        >
          &larr; Retour vers la connexion
        </Link>
      </div>
    </main>
  );
}
