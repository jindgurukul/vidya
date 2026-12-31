import Link from "next/link";
import { connection } from "next/server";
import { Camera } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { formatDate, getAlbums } from "@/lib/schoolApi";

// Albums from the admin panel. Shows nothing when there are none, or the API is down.
export default async function LatestAlbums() {
  await connection(); // never bake the list (or an API error) into the build

  const albums = await getAlbums().catch(() => []);
  if (albums.length === 0) return null;

  return (
    <section className="pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Latest albums" title="School albums" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <Link key={a.id} href={`/gallery/${a.slug}`} className="group overflow-hidden rounded-3xl border border-ink/[0.07] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <span className="block aspect-[4/3] overflow-hidden bg-cream">
                {a.cover_image?.thumbnail_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={a.cover_image.thumbnail_url}
                    srcSet={a.cover_image.srcset}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    alt={a.cover_image.alt_text || a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
              </span>
              <span className="block p-5">
                <span className="block text-xl leading-snug font-display font-semibold tracking-tight text-ink">{a.title}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/65">
                  <span className="inline-flex items-center gap-1.5"><Camera className="h-4 w-4" /> {a.image_count} photo{a.image_count === 1 ? "" : "s"}</span>
                  {a.event_date && <span>{formatDate(a.event_date)}</span>}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
