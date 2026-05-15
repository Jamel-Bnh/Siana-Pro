"use client";

import { useState } from "react";
import Link from "next/link";
import { apiForgotPassword } from "@/lib/auth-api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await apiForgotPassword(email);
      if (res.ok) {
        setSuccess(
          "Un e-mail de réinitialisation vous a été envoyé si votre compte existe.",
        );
        setEmail("");
      } else {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#101828]">Mot de passe oublié</h1>
      <p className="mt-4 text-[#475467]">
        Entrez l&apos;adresse e-mail associée à votre compte Pro pour recevoir
        un lien de réinitialisation.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-[#d9e3f4] bg-white p-6 shadow-sm space-y-4"
      >
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 rounded-lg bg-green-50 text-green-600 text-sm">
            {success}
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Adresse e-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            disabled={loading}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !email}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Envoi en cours..." : "Envoyer le lien"}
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
