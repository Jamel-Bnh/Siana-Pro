import { useMemo, useState } from "react";
import { CalendarClock, ChevronLeft, ChevronRight, Clock3, Lock, Plus, Repeat2 } from "lucide-react";

import type { CalendrierEvent } from "./CalendrierEventCard";

type CalendrierEventsListProps = {
  events: CalendrierEvent[];
  loading: boolean;
};

const WEEK_DAYS = ["LUN", "MAR", "MER", "JEU", "VEN", "SAM", "DIM"];
const MONTH_LABELS = [
  "Janvier",
  "Fevrier",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Aout",
  "Septembre",
  "Octobre",
  "Novembre",
  "Decembre",
];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatHourRange(timestamp: number) {
  if (!timestamp || timestamp <= 0) {
    return "Heure non definie";
  }

  const start = new Date(timestamp * 1000);
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  const format = (date: Date) =>
    date.toLocaleTimeString("fr-TN", {
      hour: "2-digit",
      minute: "2-digit",
    });

  return `${format(start)}-${format(end)}`;
}

function startOfCurrentMonth() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export default function CalendrierEventsList({ events, loading }: CalendrierEventsListProps) {
  const [monthCursor, setMonthCursor] = useState<Date>(startOfCurrentMonth);

  const normalizedEvents = useMemo(
    () =>
      [...events]
        .filter((event) => event.scheduled_at > 0)
        .sort((a, b) => a.scheduled_at - b.scheduled_at),
    [events],
  );

  const eventsByDay = useMemo(() => {
    const grouped = new Map<string, CalendrierEvent[]>();

    for (const event of normalizedEvents) {
      const key = dateKey(new Date(event.scheduled_at * 1000));
      const existing = grouped.get(key) || [];
      existing.push(event);
      grouped.set(key, existing);
    }

    return grouped;
  }, [normalizedEvents]);

  const calendarCells = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: { key: string; dayNumber: number; inCurrentMonth: boolean; date: Date }[] = [];

    for (let i = 0; i < startOffset; i += 1) {
      const dayNumber = prevMonthDays - startOffset + i + 1;
      const date = new Date(year, month - 1, dayNumber);
      cells.push({ key: `prev-${dateKey(date)}`, dayNumber, inCurrentMonth: false, date });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      cells.push({ key: `cur-${dateKey(date)}`, dayNumber: day, inCurrentMonth: true, date });
    }

    while (cells.length < 42) {
      const dayNumber = cells.length - (startOffset + daysInMonth) + 1;
      const date = new Date(year, month + 1, dayNumber);
      cells.push({ key: `next-${dateKey(date)}`, dayNumber, inCurrentMonth: false, date });
    }

    return cells;
  }, [monthCursor]);

  const upcoming = useMemo(() => normalizedEvents.slice(0, 3), [normalizedEvents]);

  const weeklyOccupancy = useMemo(() => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    const weeklyEvents = normalizedEvents.filter((event) => {
      const date = new Date(event.scheduled_at * 1000);
      return date >= weekStart && date < weekEnd;
    });

    const usedHours = weeklyEvents.length * 2;
    const totalHours = 24;
    const rate = Math.min(100, Math.round((usedHours / totalHours) * 100));

    return { usedHours, totalHours, rate };
  }, [normalizedEvents]);

  const monthLabel = `${MONTH_LABELS[monthCursor.getMonth()]} ${monthCursor.getFullYear()}`;
  const todayKey = dateKey(new Date());

  const moveMonth = (delta: number) => {
    setMonthCursor((previous) => new Date(previous.getFullYear(), previous.getMonth() + delta, 1));
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
      <section className="rounded-[18px] border border-[#dbe3f0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
        <div className="mb-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <h3 className="text-2xl font-extrabold text-[#1b2434]">{monthLabel}</h3>
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#6d7f9c] hover:bg-[#edf2fb]"
              aria-label="Mois precedent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => moveMonth(1)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#6d7f9c] hover:bg-[#edf2fb]"
              aria-label="Mois suivant"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span className="rounded-full bg-[#e8efff] px-3 py-1 text-xs font-bold text-[#2459ce]">Aujourd&apos;hui</span>
        </div>

        <div className="grid grid-cols-7 overflow-hidden rounded-[14px] border border-[#e2e8f3]">
          {WEEK_DAYS.map((day) => (
            <div key={day} className="h-9 border-b border-[#e2e8f3] bg-[#f7f9fd] px-3 py-2 text-[11px] font-bold tracking-[0.08em] text-[#7d8ca5]">
              {day}
            </div>
          ))}

          {loading
            ? Array.from({ length: 42 }).map((_, index) => (
                <div key={`skeleton-${index}`} className="h-[96px] border-t border-[#eef2f8] bg-white" />
              ))
            : calendarCells.map((cell) => {
                const key = dateKey(cell.date);
                const items = eventsByDay.get(key) || [];
                const isToday = key === todayKey;

                return (
                  <div key={cell.key} className="h-[96px] border-t border-[#eef2f8] border-r border-r-[#eef2f8] p-1.5 last:border-r-0">
                    <p
                      className={[
                        "text-sm font-bold",
                        cell.inCurrentMonth ? "text-[#1f2b3d]" : "text-[#b4bfd1]",
                        isToday ? "text-[#2459ce]" : "",
                      ].join(" ")}
                    >
                      {cell.dayNumber}
                    </p>

                    <div className="mt-1 space-y-1">
                      {items.slice(0, 2).map((event) => (
                        <div
                          key={event.id}
                          className={[
                            "truncate rounded px-1.5 py-[2px] text-[10px] font-semibold",
                            event.flow_type === "quote"
                              ? "bg-[#e8efff] text-[#2459ce]"
                              : "bg-[#ffe9da] text-[#c65b1c]",
                          ].join(" ")}
                        >
                          {event.service_label || "Intervention"}
                        </div>
                      ))}
                      {items.length > 2 ? <p className="text-[10px] font-bold text-[#8ea0bc]">+{items.length - 2}</p> : null}
                    </div>
                  </div>
                );
              })}
        </div>

        {!loading && events.length === 0 ? (
          <div className="mt-4 rounded-[12px] border border-dashed border-[#d4dbe7] bg-[#f9fbff] px-4 py-5 text-center text-sm text-[#6f7f97]">
            Aucune intervention planifiee ce mois-ci.
          </div>
        ) : null}
      </section>

      <aside className="space-y-4">
        <article className="rounded-[14px] bg-[#2459ce] p-4 text-white shadow-[0_10px_24px_rgba(36,89,206,0.3)]">
          <h4 className="text-xl font-extrabold">Gestion des Creneaux</h4>
          <p className="mt-2 text-xs text-[#d9e5ff]">
            Bloquez rapidement vos heures d&apos;indisponibilite ou ouvrez de nouveaux creneaux pour vos clients.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white/14 text-xs font-bold">
              <Lock className="h-4 w-4" />
              BLOQUER
            </button>
            <button type="button" className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white/14 text-xs font-bold">
              <Repeat2 className="h-4 w-4" />
              RECURRENT
            </button>
          </div>
        </article>

        <article className="rounded-[14px] border border-[#dbe3f0] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-extrabold text-[#1b2434]">Rendez-vous a venir</h4>
            <button type="button" className="text-xs font-bold text-[#2459ce]">
              Tout voir
            </button>
          </div>

          <div className="space-y-2.5">
            {upcoming.length === 0 ? (
              <p className="rounded-[10px] bg-[#f4f7fc] px-3 py-4 text-xs text-[#708099]">Aucun rendez-vous a venir.</p>
            ) : (
              upcoming.map((event) => {
                const date = new Date(event.scheduled_at * 1000);
                const day = pad(date.getDate());
                const month = MONTH_LABELS[date.getMonth()].slice(0, 3).toUpperCase();

                return (
                  <article key={event.id} className="flex gap-3 rounded-[10px] bg-[#f4f7fc] p-2.5">
                    <div className="flex h-10 w-10 flex-col items-center justify-center rounded-[8px] bg-[#e7efff] text-[#2459ce]">
                      <span className="text-[9px] font-bold">{month}</span>
                      <span className="text-xs font-extrabold leading-none">{day}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#1f2b3d]">{event.service_label || "Intervention"}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#71819a]">
                        <Clock3 className="h-3 w-3" />
                        {formatHourRange(event.scheduled_at)}
                      </p>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </article>

        <article className="rounded-[14px] border border-[#dbe3f0] bg-white p-4">
          <h4 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1b2434]">
            <CalendarClock className="h-4 w-4 text-[#2459ce]" />
            Apercu Hebdomadaire
          </h4>

          <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#6e7f99]">
            <span>Taux d&apos;occupation</span>
            <span>{weeklyOccupancy.rate}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-[#e6ecf8]">
            <div
              className="h-full rounded-full bg-[#2459ce]"
              style={{ width: `${weeklyOccupancy.rate}%` }}
            />
          </div>

          <p className="mt-3 text-[11px] text-[#708099]">
            Vous avez {weeklyOccupancy.usedHours} heures reservees cette semaine sur {weeklyOccupancy.totalHours} heures disponibles.
          </p>
        </article>
      </aside>

      <button
        type="button"
        className="fixed bottom-8 right-8 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2459ce] text-white shadow-[0_12px_24px_rgba(36,89,206,0.35)]"
        aria-label="Ajouter"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}
