import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import GalleryBrowser from "@/components/GalleryBrowser";
import PageHero from "@/components/PageHero";
import { photo } from "@/lib/gallery";
import { formatDate, getAlbum } from "@/lib/schoolApi";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const album = await getAlbum(decodeURIComponent(slug)).catch(() => null);
  return { title: album?.title || "Album", description: album?.description || undefined };
}

async function AlbumDetail({ params }) {
  await connection();
  const { slug } = await params;

  let album;
  try {
    album = await getAlbum(decodeURIComponent(slug));
  } catch {
    return (
      <>
        <PageHero image={photo("annual-07")} eyebrow="Gallery" title="Album" />
        <p className="mx-auto max-w-7xl px-4 sm:px-6 py-20 text-center text-ink/65">This album could not be loaded. Please try again in a few minutes.</p>
      </>
    );
  }
  if (!album) notFound();

  const { title } = album;
  const subtitle = [album.event_date && formatDate(album.event_date), album.location].filter(Boolean).join(" · ");
  const photos = (album.images?.data ?? []).filter((p) => p.sizes.length > 0).map((p) => ({
    id: p.public_id,
    src: p.display_url,
    w: p.width,
    h: p.height,
    alt: p.alt_text || p.caption || title,
    blur: p.placeholder,
    sizes: p.sizes,
    download: p.can_download ? p.download_url : "",
  }));

  return (
    <>
      <PageHero image={photo("annual-07")} eyebrow="Gallery" title={title} subtitle={subtitle} />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        {album.description && <p className="mx-auto mb-12 max-w-3xl whitespace-pre-line text-center text-lg leading-relaxed text-ink/65">{album.description}</p>}
        <GalleryBrowser photos={photos} title={title} />
        <div className="mt-14 text-center">
          <Link href="/gallery" className="inline-flex items-center gap-2 px-6 py-3 font-semibold transition rounded-full bg-ink text-white hover:bg-saffron">
            <ArrowLeft className="h-4 w-4" /> All albums
          </Link>
        </div>
      </section>
    </>
  );
}

export default function AlbumPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AlbumDetail params={params} />
    </Suspense>
  );
}
