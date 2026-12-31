import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

const homepageProjectSlugs = [
  "east-lindfield-interior-painting",
  "east-lindfield-exterior-painting",
  "east-lindfield-garage-painting",
  "chatswood-apartment-interior-repaint",
  "office-room-interior-painting-refresh",
  "mould-damaged-ceiling-restoration-sydney",
  "silverwater-commercial-exterior-facade-repaint",
  "dee-why-strata-high-ceiling-wall-repaint",
  "exterior-house-painting-refresh",
];

export function ProjectPreview() {
  const previewProjects = homepageProjectSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {previewProjects.map((project) => (
        <article
          key={project.title}
          className="group overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <Link href={`/projects#${project.slug}`} className="block">
            <div className="grid h-56 grid-cols-2 bg-mist">
              <div className="relative overflow-hidden">
                <Image
                  src={project.beforeImage}
                  alt={project.beforeImageAlt}
                  data-original-brightness="true"
                  fill
                  sizes="(min-width: 768px) 16vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  Before
                </span>
              </div>
              <div className="relative overflow-hidden">
                <Image
                  src={project.afterImage}
                  alt={project.afterImageAlt}
                  fill
                  sizes="(min-width: 768px) 16vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-eucalyptus/95 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  After
                </span>
              </div>
            </div>
          </Link>
          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
              {project.location} - {project.serviceType}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">
              <Link
                href={`/projects#${project.slug}`}
                className="hover:text-eucalyptus"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-6 text-ink/65">
              {project.description}
            </p>
          </div>
        </article>
      ))}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-semibold text-eucalyptus md:col-span-3"
      >
        View all Before / After projects
        <ArrowRight aria-hidden="true" size={18} />
      </Link>
    </div>
  );
}
