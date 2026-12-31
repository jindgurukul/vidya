import { connection } from "next/server";
import SectionHeading from "@/components/SectionHeading";
import EventCard from "./EventCard";
import { getEvents } from "@/lib/schoolApi";

// Events from the admin panel.
export default async function EventsList() {
  await connection(); // never bake the list (or an API error) into the build

  const events = await getEvents().catch(() => null);
  if (!events) {
    return <p className="py-10 text-center text-ink/65">Events could not be loaded. Please try again in a few minutes.</p>;
  }

  return (
    <div className="space-y-20">
      <div>
        <SectionHeading eyebrow="Mark your calendar" title="Upcoming events" />
        {events.upcoming.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.upcoming.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        ) : (
          <p className="mt-12 text-center text-ink/65">No upcoming events right now. Please check back soon.</p>
        )}
      </div>
      {events.past.length > 0 && (
        <div>
          <SectionHeading eyebrow="Looking back" title="Past events" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.past.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
    </div>
  );
}
