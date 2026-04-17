import CalendrierEventCard, { type CalendrierEvent } from "./CalendrierEventCard";

type CalendrierEventsListProps = {
  events: CalendrierEvent[];
  loading: boolean;
};

export default function CalendrierEventsList({ events, loading }: CalendrierEventsListProps) {
  return (
    <div className="space-y-4">
      {loading
        ? Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-28 rounded-2xl bg-white" />
          ))
        : events.map((event) => <CalendrierEventCard key={event.id} event={event} />)}

      {!loading && events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d0d5dd] bg-white px-4 py-8 text-center text-sm text-[#667085]">
          Aucune intervention a venir pour le moment.
        </div>
      ) : null}
    </div>
  );
}
