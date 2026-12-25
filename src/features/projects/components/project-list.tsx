"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ManagedImage } from "@/ui/primitives/image";
import { trackProjectOpen } from "@/analytics";
import type { Locale } from "@/i18n";
import { localizePath } from "@/i18n";
import type { Project } from "../types/project";
import type { ProjectsContent } from "../types/projects";

interface ProjectListProps {
  projects: readonly Project[];
  locale: Locale;
  labels: ProjectsContent["labels"];
}

function ProjectCard({ project, locale, labels, isPriority }: {
  project: Project;
  locale: Locale;
  labels: ProjectsContent["labels"];
  isPriority: boolean;
}) {
  const artworkStyle = {
    "--artwork-light": project.artworkBackground?.light ?? "var(--surface)",
    "--artwork-dark": project.artworkBackground?.dark ?? "var(--surface)",
  } as CSSProperties;

  return (
    <Link
      href={project.website ?? localizePath(`/projects/${project.slug}`, locale)}
      target={project.website ? "_blank" : undefined}
      rel={project.website ? "noopener noreferrer" : undefined}
      onClick={() => trackProjectOpen(project.slug)}
      data-motion-reveal="item"
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-sm border border-border bg-surface motion-project focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div
        style={artworkStyle}
        className="ui-media-frame relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-border bg-[var(--artwork-light)] dark:bg-[var(--artwork-dark)]"
      >
        {project.artwork ? (
          <ManagedImage
            src={project.artwork}
            alt={`${project.title} brand artwork`}
            width={660}
            height={372}
            priority={isPriority}
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-contain ${project.artworkClassName ?? "h-[65%] w-auto"} ${project.artworkLight ? "project-artwork-dark" : ""}`}
          />
        ) : null}
        {project.artworkLight ? (
          <ManagedImage
            src={project.artworkLight}
            alt={`${project.title} brand artwork`}
            width={660}
            height={372}
            loading={isPriority ? "eager" : "lazy"}
            sizes="(min-width: 768px) 50vw, 100vw"
            className={`object-contain project-artwork-light ${project.artworkClassName ?? "h-[65%] w-auto"}`}
          />
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 className="min-w-0 text-xl font-semibold tracking-tight sm:text-3xl">{project.title}</h2>
        </div>
        <p className="mt-2 text-base leading-6 text-fg-secondary sm:mt-3 sm:leading-7">{project.summary}</p>
        <div className="mt-auto pt-4 sm:pt-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 sm:pt-4">
            <span className="font-mono text-xs text-fg-muted">{project.status}</span>
            <span className="text-sm font-medium text-fg-secondary">{labels.viewProject}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ProjectList({ projects, locale, labels }: ProjectListProps) {
  return (
    <div className="motion-stagger site-grid md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} locale={locale} labels={labels} isPriority={index < 2} />
      ))}
    </div>
  );
}
