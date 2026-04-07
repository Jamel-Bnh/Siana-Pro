"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CalendarClock,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Headphones,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Shield,
  ShieldCheck,
  Ticket,
  UserCog,
} from "lucide-react";

import EspaceClientSidebar from "@/app/(protected)/espace-client/components/EspaceClientSidebar";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const helpCategories = [
  {
    title: "Garantie Siana",
    description:
      "Découvrez comment fonctionne notre protection exclusive pour vos réservations éligibles.",
    link: "En savoir plus",
    icon: ShieldCheck,
    accent: "text-[#2f5ec6]",
    badge: "bg-[#eef4ff] text-[#2f5ec6]",
    large: true,
  },
  {
    title: "Réservations",
    description: "Modification, annulation et gestion de vos rendez-vous.",
    articles: 12,
    icon: CalendarClock,
    accent: "text-[#ff8a1c]",
    badge: "bg-[#fff3e8] text-[#ff8a1c]",
  },
  {
    title: "Paiements",
    description: "Factures, mode de paiement et remboursements.",
    articles: 8,
    icon: CreditCard,
    accent: "text-[#24a25a]",
    badge: "bg-[#edfdf3] text-[#24a25a]",
  },
  {
    title: "Compte & Sécurité",
    description: "Gérez votre identifiant, vos accès et la confidentialité.",
    articles: 15,
    icon: UserCog,
    accent: "text-[#9b5cf6]",
    badge: "bg-[#f3edff] text-[#9b5cf6]",
  },
  {
    title: "Signalement",
    description: "Signaler un comportement ou un problème technique.",
    articles: 5,
    icon: AlertTriangle,
    accent: "text-[#ef4444]",
    badge: "bg-[#fff0f0] text-[#ef4444]",
  },
];

const faqItems = [
  {
    question: "Comment annuler ma réservation moins de 24h avant ?",
    answer:
      "Vous pouvez ouvrir la réservation concernée, puis utiliser l’option Annuler si elle reste éligible. Selon le délai et le statut, des frais peuvent s’appliquer.",
  },
  {
    question: "Quels sont les délais de remboursement ?",
    answer:
      "Les remboursements sont traités après validation du dossier, puis crédités selon le moyen de paiement utilisé. Le délai varie généralement entre 3 et 10 jours ouvrables.",
  },
  {
    question: "Comment devenir partenaire Siana Pro ?",
    answer:
      "Rendez-vous sur le parcours Devenir Pro, complétez votre profil professionnel et soumettez vos justificatifs. Notre équipe valide ensuite votre dossier.",
  },
];

const stats = [
  { value: "98%", label: "SATISFACTION" },
  { value: "24/7", label: "SUPPORT DISPO" },
  { value: "5k+", label: "GUIDES EN LIGNE" },
  { value: "< 1h", label: "PREMIER CONTACT" },
];

function BrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src={getStaticAssetUrl("/Container%20(1).png")}
        alt="Siana Pro"
        width={122}
        height={28}
        className="h-6 w-auto"
        priority
      />
    </Link>
  );
}

export default function AidePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-[#233760]">
      <header className="border-b border-[#e8edf7] bg-white">
        <div className="mx-auto flex w-full max-w-350 items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <div className="flex items-center gap-8">
            <BrandLogo />

            <nav className="hidden items-center gap-8 md:flex">
              <Link href="/espace-client" className="text-[14px] font-medium text-[#6d7d9c] transition-colors hover:text-[#1f3d7a]">
                Tableau de bord
              </Link>
              <Link
                href="/aide"
                className="border-b-2 border-[#ff8a1c] pb-2 text-[14px] font-semibold text-[#1f3d7a]"
              >
                Centre d&apos;aide
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <label className="hidden h-10 w-65 items-center gap-2 rounded-full bg-[#f5f7fc] px-4 text-[#90a0bf] shadow-[inset_0_0_0_1px_rgba(224,231,244,1)] md:inline-flex lg:w-80">
              <Search className="h-4 w-4" />
              <input
                aria-label="Rechercher une aide"
                placeholder="Rechercher une aide..."
                className="w-full bg-transparent text-[13px] text-[#4a5b7a] placeholder:text-[#9bacca]"
              />
            </label>

            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5e6f92] transition-colors hover:bg-[#f5f7fc]">
              <Bell className="h-4.5 w-4.5" />
            </button>
            <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5e6f92] transition-colors hover:bg-[#f5f7fc]">
              <CircleHelp className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-2 rounded-full bg-transparent pl-1">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#e3c2ad] text-[13px] font-bold text-white shadow-sm">
                J
              </div>
              <ChevronDown className="h-4 w-4 text-[#8494b2]" />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-350 gap-4 px-3 py-4 lg:gap-6 lg:px-6 lg:py-5">
        <div className="hidden lg:block lg:w-72.5 lg:shrink-0">
          <EspaceClientSidebar />
        </div>

        <section className="min-w-0 flex-1">
          <div className="rounded-[28px] bg-[#2949a0] px-6 py-8 text-white shadow-[0_18px_40px_rgba(41,73,160,0.22)] lg:px-10 lg:py-10">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.03em] lg:text-[40px]">
                Comment pouvons-nous vous aider ?
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-6 text-[#d6e0ff] lg:text-[15px]">
                Recherchez des réponses rapides dans nos guides et notre base de
                connaissances, ou contactez notre équipe si vous avez besoin d&apos;un
                accompagnement.
              </p>

              <div className="mx-auto mt-6 flex w-full max-w-2xl items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_rgba(24,39,84,0.18)] lg:px-5">
                <Search className="h-5 w-5 shrink-0 text-[#97a5c1]" />
                <input
                  placeholder="Décrivez votre problème (ex: annuler une réservation...)"
                  className="w-full bg-transparent text-[14px] text-[#41608a] placeholder:text-[#9aa9c3] lg:text-[15px]"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#d6e0ff]">
                <span className="mr-1 text-[#bcd0ff]">Recherches fréquentes :</span>
                {[
                  "Politique de remboursement",
                  "Modifier profil",
                  "Facturation",
                ].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="rounded-full border border-[#4d6bc5] bg-[#2f53ad] px-3 py-1 font-medium text-white transition-colors hover:bg-[#355ab7]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <article className="rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)] lg:col-span-2 lg:p-6">
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-xl">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#2f5ec6]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-[18px] font-bold text-[#1e2f5f] lg:text-[20px]">
                    Garantie Siana
                  </h2>
                  <p className="mt-2 text-[13px] leading-6 text-[#687b9f] lg:text-[14px]">
                    Découvrez comment fonctionne notre protection exclusive et
                    les conditions d&apos;éligibilité de chaque intervention.
                  </p>
                  <Link href="/conditions" className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#ff8a1c] transition-colors hover:text-[#ea6f00]">
                    En savoir plus
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#cfe0ff] bg-[#f4f8ff] lg:flex lg:h-36 lg:w-36">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e8f0ff] text-[#9db7ea]">
                    <Shield className="h-10 w-10" />
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff2e8] text-[#ff8a1c]">
                <Ticket className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-[18px] font-bold text-[#1e2f5f]">Réservations</h3>
              <p className="mt-2 text-[13px] leading-6 text-[#687b9f]">
                Modification, annulation et gestion de vos rendez-vous.
              </p>
              <p className="mt-4 text-[14px] font-semibold text-[#2f5ec6]">12 articles</p>
            </article>

            {helpCategories.slice(2).map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
                >
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${category.badge}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#1e2f5f]">{category.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[#687b9f]">{category.description}</p>
                  <p className={`mt-4 text-[14px] font-semibold ${category.accent}`}>{category.articles} articles</p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-end justify-between gap-4">
            <h2 className="text-[20px] font-bold text-[#1e2f5f] lg:text-[22px]">Questions fréquentes</h2>
            <Link href="/conditions" className="text-[13px] font-semibold text-[#2f5ec6] transition-colors hover:text-[#1f3d7a]">
              Voir tout le FAQ
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {faqItems.map((item, index) => {
              const open = openFaq === index;

              return (
                <div key={item.question} className="rounded-2xl border border-[#edf1f7] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.03)]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-[14px] font-semibold text-[#27417d] lg:text-[15px]">{item.question}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-[#9aa9c3] transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>

                  {open ? (
                    <div className="border-t border-[#edf1f7] px-5 py-4 text-[13px] leading-6 text-[#667996] lg:text-[14px]">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <section className="mt-8 rounded-[26px] bg-[#f4f7fc] px-5 py-6 lg:px-6 lg:py-7">
            <div className="max-w-3xl">
              <h2 className="text-[20px] font-bold text-[#1e2f5f] lg:text-[22px]">
                Vous ne trouvez pas votre réponse ?
              </h2>
              <p className="mt-1 text-[13px] text-[#6c7f9f] lg:text-[14px]">
                Nos agents sont disponibles pour vous accompagner.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#edf3ff] text-[#2f5ec6]">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Discuter avec nous</h3>
                <p className="mt-1 text-[11px] text-[#8a97b4]">Temps de réponse : ~ 2 min</p>
                <button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#2f63ff] text-[14px] font-semibold text-white transition-colors hover:bg-[#2857df]">
                  Démarrer le chat
                </button>
              </article>

              <article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fff2e8] text-[#ff8a1c]">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Appelez-nous</h3>
                <p className="mt-1 text-[11px] text-[#8a97b4]">Disponible du Lun au Ven (8h-18h)</p>
                <button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#ff8a1c] bg-white text-[14px] font-semibold text-[#ff8a1c] transition-colors hover:bg-[#fff7f0]">
                  Appeler le +33 1 02...
                </button>
              </article>

              <article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#eef2f8] text-[#6b7d9f]">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Envoyez un email</h3>
                <p className="mt-1 text-[11px] text-[#8a97b4]">Réponse sous 24 heures ouvrées</p>
                <button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#10182f] text-[14px] font-semibold text-white transition-colors hover:bg-[#0b1224]">
                  Ouvrir un ticket
                </button>
              </article>
            </div>
          </section>

          <div className="mt-8 border-t border-[#e8edf7] pt-6">
            <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[18px] font-extrabold tracking-[-0.02em] text-[#8493c0] lg:text-[21px]">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b2bdd6]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <button
        type="button"
        className="fixed bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ff7a1a] text-white shadow-[0_10px_28px_rgba(255,122,26,0.32)] transition-transform hover:scale-105"
        aria-label="Support"
      >
        <Headphones className="h-5 w-5" />
      </button>
    </div>
  );
}