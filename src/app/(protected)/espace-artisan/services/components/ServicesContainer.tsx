"use client";

import { useMemo, useState } from "react";
import { Flame, Leaf, MapPin, Plus, Plug2, Wrench } from "lucide-react";

import type { PublicCategory } from "@/types/public-services";
import type { ServiceFormState } from "../types";

type ServicesContainerProps = {
  categories: PublicCategory[];
  form: ServiceFormState;
  updateField: <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => void;
  addSkill: (name: string) => void;
  toggleSkill: (name: string) => void;
  addZone: () => void;
  removeZone: (zone: string) => void;
};

type SkillIconProps = {
  name: string;
  enabled: boolean;
};

function normalizeTextKey(value: string) {
  return value.trim().toLowerCase();
}

function SkillIcon({ name, enabled }: SkillIconProps) {
  const key = normalizeTextKey(name);
  const colorClass = enabled ? "text-[#2459ce]" : "text-[#9aa7bc]";

  if (key.includes("chauff") || key.includes("therm")) {
    return <Flame className={`h-5 w-5 ${colorClass}`} />;
  }

  if (key.includes("elect") || key.includes("meca") || key.includes("auto")) {
    return <Plug2 className={`h-5 w-5 ${colorClass}`} />;
  }

  if (key.includes("jardin") || key.includes("paysag")) {
    return <Leaf className={`h-5 w-5 ${colorClass}`} />;
  }

  return <Wrench className={`h-5 w-5 ${colorClass}`} />;
}

type SwitchButtonProps = {
  checked: boolean;
  onToggle: () => void;
};

function SwitchButton({ checked, onToggle }: SwitchButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition ${checked ? "bg-[#2459ce]" : "bg-[#d6dde8]"}`}
      aria-label={checked ? "Desactiver" : "Activer"}
    >
      <span
        className={`h-5 w-5 rounded-full bg-white shadow-sm transition ${checked ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
  );
}

export default function ServicesContainer({
  categories,
  form,
  updateField,
  addSkill,
  toggleSkill,
  addZone,
  removeZone,
}: ServicesContainerProps) {
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [skillDraft, setSkillDraft] = useState("");
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [zoneDraft, setZoneDraft] = useState("");

  const visibleZones = form.zones;
  const typedZoneQuery = zoneDraft.trim();
  const latestSavedZone = form.zones[form.zones.length - 1]?.trim() || "";
  const mapQuery =
    typedZoneQuery ||
    latestSavedZone ||
    form.locationAddress.trim() ||
    form.locationLabel.trim() ||
    "Tunisie";
  const googleMapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=12&output=embed`;

  const skillSuggestions = useMemo(() => {
    const existingSkills = new Set(form.skills.map((skill) => normalizeTextKey(skill.name)));

    return categories
      .map((category) => category.name)
      .filter((name) => !existingSkills.has(normalizeTextKey(name)))
      .slice(0, 6);
  }, [categories, form.skills]);

  const handleAddSkill = () => {
    if (!isAddingSkill) {
      setIsAddingSkill(true);
      setSkillDraft(skillSuggestions[0] || "");
      return;
    }

    const entered = skillDraft.trim();
    if (!entered) {
      return;
    }

    addSkill(entered);

    const matchingCategory = categories.find(
      (category) => normalizeTextKey(category.name) === normalizeTextKey(entered),
    );
    if (matchingCategory && !form.categoryId) {
      updateField("categoryId", String(matchingCategory.id));
    }

    setSkillDraft("");
    setIsAddingSkill(false);
  };

  const cancelAddSkill = () => {
    setSkillDraft("");
    setIsAddingSkill(false);
  };

  const handleAddZone = () => {
    if (!isAddingZone) {
      setIsAddingZone(true);
      setZoneDraft("");
      return;
    }

    const zone = zoneDraft.trim();

    if (!zone) {
      return;
    }

    updateField("newZone", zone);
    addZone();

    setZoneDraft("");
    setIsAddingZone(false);
  };

  const cancelAddZone = () => {
    setZoneDraft("");
    setIsAddingZone(false);
  };

  const handleRemoveZone = (zone: string) => {
    removeZone(zone);
  };

  return (
    <div className="space-y-5">
      <article className="rounded-2xl border border-[#d7deeb] bg-white p-5 shadow-[0_1px_0_rgba(16,24,40,0.02)]">
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-[22px] font-bold tracking-[-0.01em] text-[#1f2430]">
            <Wrench className="h-6 w-6 text-[#2459ce]" />
            Mes Competences
          </h2>
          <span className="rounded-full bg-[#eaf1ff] px-4 py-1 text-xs font-semibold tracking-[0.06em] text-[#1f56c9]">ACTIF</span>
        </div>

        <div className="mt-5 space-y-3">
          {form.skills.map((skill) => (
            <article
              key={skill.name}
              className="flex items-center justify-between rounded-[14px] bg-[#f3f5f9] px-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#e5eaf3] bg-white">
                  <SkillIcon name={skill.name} enabled={skill.enabled} />
                </div>
                <div>
                  <p className={`text-[27px] font-semibold leading-none ${skill.enabled ? "text-[#1f2430]" : "text-[#677489]"}`}>
                    {skill.name}
                  </p>
                  <p className="mt-1 text-[13px] text-[#6a7b97]">Service ajoute par l&apos;artisan</p>
                </div>
              </div>
              <SwitchButton
                checked={skill.enabled}
                onToggle={() => toggleSkill(skill.name)}
              />
            </article>
          ))}

          <button
            type="button"
            onClick={handleAddSkill}
            className="w-full rounded-[14px] border border-dashed border-[#b8c7df] px-4 py-2.5 text-[14px] font-semibold text-[#5d77a3] transition hover:bg-[#f8fbff]"
          >
            {isAddingSkill ? "Valider la competence" : "+ Ajouter une competence"}
          </button>

          {isAddingSkill ? (
            <div className="flex flex-wrap items-center gap-2 rounded-[12px] bg-[#eef3fb] p-2.5">
              <input
                type="text"
                value={skillDraft}
                onChange={(event) => setSkillDraft(event.target.value)}
                placeholder={skillSuggestions.join(", ") || "Ex: Jardinier, Mecanicien"}
                className="h-9 min-w-[220px] flex-1 rounded-[8px] border border-[#c9d5ea] bg-white px-3 text-sm outline-none focus:border-[#2459ce]"
              />
              <button
                type="button"
                onClick={cancelAddSkill}
                className="h-9 rounded-[8px] px-3 text-xs font-semibold text-[#5d77a3] hover:bg-[#e3ebf8]"
              >
                Annuler
              </button>
            </div>
          ) : null}
        </div>
      </article>

      <article className="rounded-2xl border border-[#d7deeb] bg-white p-5">
        <h2 className="inline-flex items-center gap-2 text-[22px] font-bold tracking-[-0.01em] text-[#1f2430]">
          <MapPin className="h-6 w-6 text-[#2459ce]" />
          Zone d&apos;intervention
        </h2>

        <div className="mt-4 flex flex-wrap gap-3">
          {visibleZones.map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => handleRemoveZone(zone)}
              className="rounded-[8px] bg-[#2459ce] px-4 py-1.5 text-[14px] font-semibold text-white"
            >
              {zone} x
            </button>
          ))}
          <button
            type="button"
            onClick={handleAddZone}
            className="inline-flex items-center gap-1 rounded-[8px] bg-[#d9e0ee] px-4 py-1.5 text-[14px] font-semibold text-[#5f7190]"
          >
            <Plus className="h-4 w-4" /> {isAddingZone ? "Valider" : "Ajouter"}
          </button>
        </div>

        {isAddingZone ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-[12px] bg-[#eef3fb] p-2.5">
            <input
              type="text"
              value={zoneDraft}
              onChange={(event) => setZoneDraft(event.target.value)}
              placeholder="Ex: Tunis, Sousse, Sfax"
              className="h-9 min-w-[220px] flex-1 rounded-[8px] border border-[#c9d5ea] bg-white px-3 text-sm outline-none focus:border-[#2459ce]"
            />
            <button
              type="button"
              onClick={cancelAddZone}
              className="h-9 rounded-[8px] px-3 text-xs font-semibold text-[#5d77a3] hover:bg-[#e3ebf8]"
            >
              Annuler
            </button>
          </div>
        ) : null}

        <div className="relative mt-5 h-[260px] overflow-hidden rounded-[12px] bg-[#d9dde4]">
          <iframe
            title="Localisation artisan"
            src={googleMapSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),rgba(255,255,255,0)_65%)]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[5px] border-white bg-[#2459ce] shadow-[0_0_0_8px_rgba(255,255,255,0.45)]" />
        </div>
      </article>
    </div>
  );
}
