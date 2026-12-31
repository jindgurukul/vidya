import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { eventDates } from "@/lib/schoolApi";

export default function EventCard({ event }) {
  return (
    <Link href={`/events/${event.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.07] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      {event.cover_image_full_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={event.cover_image_full_url} alt={event.image_alt_text || event.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
      ) : (
        <span className="grid aspect-[16/10] w-full place-items-center bg-cream">
          <CalendarDays className="h-12 w-12 text-saffron" />
        </span>
      )}
      <span className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-2 text-sm font-semibold text-saffron">
          <CalendarDays className="h-4 w-4 shrink-0" /> {eventDates(event)}
        </span>
        <span className="mt-2 block text-xl leading-snug font-display font-semibold tracking-tight text-ink">{event.title}</span>
        {event.excerpt && <span className="mt-2 line-clamp-3 block text-sm leading-relaxed text-ink/65">{event.excerpt}</span>}
        {event.location_name && (
          <span className="mt-auto flex items-center gap-2 pt-4 text-sm text-ink/65">
            <MapPin className="h-4 w-4 shrink-0" /> {event.location_name}
          </span>
        )}
      </span>
    </Link>
  );
}
