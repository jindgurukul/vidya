import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import sanitizeHtml from "sanitize-html";
import PageHero from "@/components/PageHero";
import { photo } from "@/lib/gallery";
import { eventDates, eventTimes, getEvent } from "@/lib/schoolApi";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEvent(decodeURIComponent(slug)).catch(() => null);
  if (!event) return { title: "Event" };
  return {
    title: event.meta_title || event.title,
    description: event.meta_description || event.excerpt || undefined,
    openGraph: event.cover_image_full_url ? { images: [event.cover_image_full_url] } : undefined,
  };
}

// The description is HTML from the admin editor: keep formatting, drop scripts.
const cleanHtml = (html) =>
  sanitizeHtml(html, {
    allowedTags: ["p", "br", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "h1", "h2", "h3", "h4", "img"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt"], li: ["data-list"] },
    transformTags: { a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer" }) },
  });

const HTML_STYLE =
  "space-y-4 text-lg leading-relaxed [overflow-wrap:anywhere] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_h1]:text-3xl [&_h2]:text-2xl [&_h3]:text-xl [&_img]:rounded-xl [&_li[data-list=bullet]]:list-disc [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6";

async function EventDetail({ params }) {
  await connection();
  const { slug } = await params;

  let event;
  try {
    event = await getEvent(decodeURIComponent(slug));
  } catch {
    return (
      <>
        <PageHero image={photo("annual-07")} eyebrow="Event" title="Event" />
        <p className="mx-auto max-w-7xl px-4 sm:px-6 py-20 text-center text-ink/65">This event could not be loaded. Please try again in a few minutes.</p>
      </>
    );
  }
  if (!event) notFound();

  const times = eventTimes(event);
  const place = [event.location_name, event.location_address].filter(Boolean).join(", ");
  const mapUrl = /^https?:\/\//i.test(event.location_map_url || "") ? event.location_map_url : "";

  return (
    <>
      <PageHero image={photo("annual-07")} eyebrow="Event" title={event.title} subtitle={event.excerpt} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap gap-x-8 gap-y-3 p-6 rounded-3xl border border-ink/[0.07] bg-white shadow-sm text-ink/65">
            <span className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-saffron" /> {eventDates(event)}</span>
            {times && <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-saffron" /> {times}</span>}
            {place && <span className="flex items-center gap-2"><MapPin className="h-5 w-5 shrink-0 text-saffron" /> {place}</span>}
            {mapUrl && <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline text-saffron">View on map</a>}
          </div>
          {event.cover_image_full_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={event.cover_image_full_url} alt={event.image_alt_text || event.title} className="mt-8 w-full rounded-2xl" />
          )}
          {event.description && (
            <div className={`mt-8 ${HTML_STYLE}`} dangerouslySetInnerHTML={{ __html: cleanHtml(event.description) }} />
          )}
          <Link href="/events" className="mt-12 inline-flex items-center gap-2 px-6 py-3 font-semibold transition rounded-full bg-ink text-white hover:bg-saffron">
            <ArrowLeft className="h-4 w-4" /> All events
          </Link>
        </div>
      </section>
    </>
  );
}

export default function EventPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <EventDetail params={params} />
    </Suspense>
  );
}
