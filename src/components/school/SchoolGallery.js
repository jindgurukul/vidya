import { connection } from "next/server";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import GalleryBrowser from "@/components/GalleryBrowser";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getAlbumsWithPhotos, toPhotos } from "@/lib/schoolApi";

const HINDI = /[ऀ-ॿ]/;

// Album cards and every photo, all from the admin panel.
export default async function SchoolGallery() {
  await connection(); // never bake the photos (or an API error) into the build

  const albums = await getAlbumsWithPhotos().catch(() => null);
  if (!albums?.length) {
    return (
      <p className="py-24 text-center text-ink/65">
        {albums ? "Photos will be added soon." : "Photos could not be loaded. Please try again in a few minutes."}
      </p>
    );
  }

  return (
    <>
      {/* Albums */}
      <section className="bg-texture py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Albums" title="Browse by album" />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {albums.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 0.07}>
                <Link href={`/gallery/${a.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-sand/60 shadow-sm ring-1 ring-ink/[0.06] transition hover:shadow-2xl">
                  {a.cover_image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={a.cover_image.thumbnail_url}
                      srcSet={a.cover_image.srcset}
                      sizes="(min-width: 768px) 33vw, 50vw"
                      alt={a.cover_image.alt_text || a.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-6">
                    <span className="min-w-0">
                      {a.description && (
                        <span className={`line-clamp-1 block text-sm text-gold-light ${HINDI.test(a.description) ? "font-hindi" : ""}`}>{a.description}</span>
                      )}
                      <span className="block font-display text-lg font-semibold leading-tight text-white sm:text-2xl">{a.title}</span>
                      <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-white/60">{a.image_count} photo{a.image_count === 1 ? "" : "s"}</span>
                    </span>
                    <ArrowUpRight className="hidden h-10 w-10 shrink-0 rounded-full bg-white/15 p-2.5 text-white transition group-hover:bg-saffron sm:block" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Every photo */}
      <section className="scroll-mt-24 pt-20" id="photos">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="All moments" title="Life at the Vidyapeeth" subtitle="Tap any photo to view it full-size; use the arrow keys to move between photos." />
          <div className="mt-10">
            <GalleryBrowser albums={albums.map((a) => ({ slug: a.slug, label: a.title, note: a.description, photos: toPhotos(a) }))} />
          </div>
        </div>
      </section>
    </>
  );
}
