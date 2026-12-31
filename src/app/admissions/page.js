import Link from "next/link";
import { ArrowUpRight, IndianRupee } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import EnquirySection from "@/components/EnquirySection";
import { ProgrammeStrip } from "@/components/SchoolFacts";
import { SESSION } from "@/lib/calendar";
import { photo } from "@/lib/gallery";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Admissions",
  description: `Admission enquiry for session ${SESSION.label} at ${SITE.name}, ${SITE.city} — Nursery to Class 12.`,
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="प्रवेश"
        title="Admissions"
        subtitle={`Nursery to Class 12 · session ${SESSION.label}`}
        image={photo("campus-07")}
      />

      <EnquirySection id="enquiry" className="pt-20" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="At a glance" title="What we offer" />
          <div className="mt-12">
            <ProgrammeStrip />
          </div>
          <Reveal className="mt-8 flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-[#eef2e6] p-8 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-leaf text-white sm:grid">
                <IndianRupee className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-ink">Fee structure</p>
                <p className="text-ink/60">Class-wise registration, annual and monthly fees.</p>
              </div>
            </div>
            <Link href="/fees" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-saffron">
              View fees <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
