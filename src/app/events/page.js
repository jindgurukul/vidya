import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import { photo } from "@/lib/gallery";
import EventsList from "@/components/school/EventsList";

export const metadata = {
  title: "Events",
  description: "Upcoming and past events at Vinay Bal Mandir Gurukul Vidyapeeth, Jind.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero image={photo("annual-07")} eyebrow="कार्यक्रम" title="Events" subtitle="Festivals, functions and celebrations at the Vidyapeeth." />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <Suspense fallback={<p className="py-10 text-center text-ink/65">Loading events...</p>}>
          <EventsList />
        </Suspense>
      </section>
    </>
  );
}
