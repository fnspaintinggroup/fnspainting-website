import { quoteReferenceHref } from "@/lib/quote-reference";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Images,
  MapPin,
  Paintbrush,
} from "lucide-react";
import { getGalleryCollectionBySlug, getGalleryCollections } from "@/lib/cms";
import { absoluteUrl, pageMetadata, siteUrl } from "@/lib/seo";
import { photoSelections } from "@/lib/timber-window-showcase";
import { createUrlSlug } from "@/lib/url-slug";

type GalleryCollectionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const galleryCollections = await getGalleryCollections();

  return galleryCollections.map((collection) => ({
    slug: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: GalleryCollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getGalleryCollectionBySlug(slug);

  if (!collection) {
    return pageMetadata({
      title: "Painting Gallery Sydney",
      description: "View finished painting work by F&S Painting across Sydney.",
      path: "/painting-gallery",
    });
  }

  return pageMetadata({
    title: `${collection.title} Gallery`,
    description: collection.summary,
    path: `/painting-gallery/${collection.slug}`,
    image: collection.coverImage,
  });
}

function galleryImageAnchor(title: string, index: number) {
  return `${createUrlSlug(title)}-${index + 1}`;
}

export default async function GalleryCollectionPage({
  params,
}: GalleryCollectionPageProps) {
  const { slug } = await params;
  const collection = await getGalleryCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const isWilloughbyCollection = collection.suburb.includes("Willoughby");
  const timberSelection = photoSelections.find((item) => item.slug === collection.slug);
  const timberWindowImages = timberSelection?.imageTitles?.flatMap((title) => {
    const index = collection.images.findIndex((item) => item.title === title);
    return index >= 0 ? [{ item: collection.images[index], index }] : [];
  }) ?? [];
  const sashWindowImages = collection.sashWindowEvidence
    ? collection.sashWindowEvidence.imageTitles
        .map((title) => {
          const index = collection.images.findIndex(
            (item) => item.title === title,
          );
          return index >= 0
            ? { item: collection.images[index], index }
            : undefined;
        })
        .filter(
          (
            item,
          ): item is {
            item: (typeof collection.images)[number];
            index: number;
          } => Boolean(item),
        )
    : [];
  const gallerySections = collection.sections
    ?.map((section) => ({
      ...section,
      items: section.imageTitles
        .map((title) => {
          const index = collection.images.findIndex(
            (item) => item.title === title,
          );
          return index >= 0
            ? { item: collection.images[index], index }
            : undefined;
        })
        .filter(
          (
            item,
          ): item is {
            item: (typeof collection.images)[number];
            index: number;
          } => Boolean(item),
        ),
    }))
    .filter((section) => section.items.length > 0) ?? [
    {
      eyebrow: "Finished photos",
      title: `${collection.suburb} painting finishes`,
      items: collection.images.map((item, index) => ({ item, index })),
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: collection.title,
    description: collection.summary,
    url: `${siteUrl}/painting-gallery/${collection.slug}`,
    image: collection.images.map((item) => absoluteUrl(item.image)),
    mainEntity: collection.images.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.caption,
      contentUrl: absoluteUrl(item.image),
      description: item.alt,
      keywords: [
        collection.category,
        collection.suburb,
        "painting gallery Sydney",
      ],
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="bg-ink px-5 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <Link
              href="/painting-gallery"
              className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to Gallery
            </Link>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gumleaf">
              <Images aria-hidden="true" size={18} />
              Location gallery
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              {collection.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              {collection.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold text-white/75">
              <span className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-2">
                <Paintbrush aria-hidden="true" size={16} />
                {collection.category}
              </span>
              <span className="inline-flex items-center gap-2 rounded border border-white/15 px-3 py-2">
                <MapPin aria-hidden="true" size={16} />
                {collection.suburb}
              </span>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-md border border-white/15 bg-white/10 sm:min-h-96">
            <Image
              src={collection.coverImage}
              alt={collection.coverAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-linen py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-end">
            <p className="text-sm font-semibold text-ink/55">
              {collection.images.length} photos
            </p>
          </div>
          <div className="space-y-14">
            {gallerySections.map((section) => (
              <div key={section.title}>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
                  {section.eyebrow}
                </p>
                <h2 className="text-3xl font-semibold leading-tight text-ink">
                  {section.title}
                </h2>
                {"summary" in section && section.summary ? (
                  <p className="mt-3 max-w-3xl leading-7 text-ink/70">
                    {section.summary}
                  </p>
                ) : null}
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {section.items.map(({ item, index }) => (
                    <article
                      key={item.title}
                      id={galleryImageAnchor(item.title, index)}
                      className="overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm"
                    >
                      <div className="relative overflow-hidden bg-mist" style={{ aspectRatio: item.aspectRatio ?? "4 / 3" }}>
                        <Image
                          src={item.image}
                          unoptimized={item.image.startsWith("/images/projects/east-lindfield/")}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                          className="object-cover transition duration-500 hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-xl font-semibold leading-tight text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-ink/65">
                          {item.caption}
                        </p>
                        <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-ink/55">
                          <MapPin aria-hidden="true" size={16} />
                          {collection.suburb}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {timberWindowImages.length > 0 ? (
        <section id="timber-window-painting" className="scroll-mt-20 bg-mist py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">
              Selected site photos
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink">
              Timber window painting: window and site views
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-ink/70">
              {timberWindowImages.length} selected photos from this project. The full original gallery remains above.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {timberWindowImages.map(({ item, index }) => (
                <article key={item.title} className="overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden bg-linen">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-semibold leading-tight text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink/65">{item.caption}</p>
                    <Link href={`#${galleryImageAnchor(item.title, index)}`} className="mt-4 inline-block text-sm font-semibold text-eucalyptus hover:text-clay">
                      View in full gallery
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {collection.sashWindowEvidence ? (
        <section id="sash-window-painting" className="bg-mist py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="rounded-md border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">
                Sash window painting at this property
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink">
                Finished sash window painting evidence
              </h2>
              <p className="mt-4 max-w-3xl leading-7 text-ink/70">
                {collection.sashWindowEvidence.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                {sashWindowImages.map(({ item, index }) => (
                  <Link
                    key={item.title}
                    href={`#${galleryImageAnchor(item.title, index)}`}
                    className="text-eucalyptus hover:text-clay"
                  >
                    View {item.title}
                  </Link>
                ))}
                <Link
                  href="/services/timber-window-painting"
                  className="text-eucalyptus hover:text-clay"
                >
                  Explore our timber and sash window painting service
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {collection.projectSlug ||
      collection.category === "Exterior Painting" ||
      isWilloughbyCollection ||
      collection.relatedLinks?.length ? (
        <section className="bg-mist py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="rounded-md border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">
                Continue exploring
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-ink">
                See related painting information
              </h2>
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                {collection.projectSlug ? (
                  <Link
                    href={`/projects/${collection.projectSlug}`}
                    className="text-eucalyptus hover:text-clay"
                  >
                    View matching Before / After
                  </Link>
                ) : null}
                {collection.category === "Exterior Painting" ? (
                  <Link
                    href="/services/exterior-painting"
                    className="text-eucalyptus hover:text-clay"
                  >
                    Exterior painting service
                  </Link>
                ) : null}
                {isWilloughbyCollection ? (
                  <Link
                    href="/painters-willoughby"
                    className="text-eucalyptus hover:text-clay"
                  >
                    Painters Willoughby
                  </Link>
                ) : null}
                {collection.relatedLinks?.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-eucalyptus hover:text-clay"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-eucalyptus py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gumleaf">
              Like this finish?
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              Request a free Sydney painting quote
            </h2>
            <p className="mt-4 max-w-2xl text-white/80">
              Share your home, strata, office, retail, or commercial painting
              details and we will help plan the right finish.
            </p>
          </div>
          <Link
            href={quoteReferenceHref("gallery", collection.slug)}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-eucalyptus transition hover:bg-gumleaf"
          >
            Get a Free Quote
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
