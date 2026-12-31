import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SchoolGallery from "@/components/school/SchoolGallery";
import { photo } from "@/lib/gallery";

export const metadata = {
  title: "Photo Gallery",
  description: "Campus, classrooms, Balvatika, science laboratory, annual functions, havan, festivals and sports at Vinay Bal Mandir Gurukul Vidyapeeth, Jind.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="छायाचित्र दीर्घा"
        title="Photo Gallery"
        subtitle="Moments from the Vidyapeeth — our campus, classrooms, celebrations, sanskar and sport."
        image={photo("annual-07")}
      />

      <Suspense fallback={<p className="py-24 text-center text-ink/65">Loading photos...</p>}>
        <SchoolGallery />
      </Suspense>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mt-14 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-saffron">
              Visit the campus <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
