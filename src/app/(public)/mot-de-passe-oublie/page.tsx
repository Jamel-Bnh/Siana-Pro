import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[#101828]">Mot de passe oublie</h1>
      <p className="mt-4 text-[#475467]">
        Pour reinitialiser votre mot de passe, contactez le support avec votre email de compte.
      </p>

      <div className="mt-8 rounded-2xl border border-[#d9e3f4] bg-white p-6 shadow-sm">
        <p className="text-sm text-[#344054]">
          Support: <a className="font-semibold text-[#1f4fbf]" href="mailto:support@sianapro.tn">support@sianapro.tn</a>
        </p>
      </div>

      <div className="mt-8">
        <Link href="/login" className="text-sm font-semibold text-[#1f4fbf] hover:underline">
          Retour vers la connexion
        </Link>
      </div>
    </main>
  );
}
