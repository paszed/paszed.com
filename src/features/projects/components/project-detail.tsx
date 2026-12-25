"use client";

import { Container } from "@/ui/layout/container";


import type { Project } from "../types/project";
import type { ProjectsContent } from "../types/projects";
import { useDiscovery } from "@/analytics";
import { TechnologyIcon } from "@/features/specs/components/technology";
import { Eyebrow } from "@/ui/typography";
import { ProjectMedia } from "./project-media";

interface ProjectDetailProps {
  project: Project;
  labels: ProjectsContent["labels"];
}

function ContentSection({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <section className="border-b border-border">
      <Container className="grid gap-4 py-9 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-12 lg:py-24">
        <Eyebrow>{title}</Eyebrow>
        <div className="min-w-0 max-w-3xl space-y-3 text-base leading-7 sm:space-y-5 sm:text-lg sm:leading-8 text-fg-secondary">
          {items.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CardSection({
  title,
  items,
  discovery,
}: {
  title: string;
  items: readonly string[];
  discovery?: string;
}) {
  const discoveryRef = useDiscovery({
    type: "capability_discovery",
    target: discovery ?? "",
  });

  return (
    <section ref={discoveryRef} className="border-b border-border">
      <Container className="grid gap-4 py-9 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-12 lg:py-24">
        <Eyebrow>{title}</Eyebrow>
        <div className="site-grid sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item}
              className="rounded-sm border border-border bg-surface p-4 transition-colors sm:p-5 hover:border-fg-muted"
            >
              <p className="text-base leading-7 sm:mt-4 sm:text-sm">{item}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProjectDetail({ project, labels }: ProjectDetailProps) {
  return (
    <article>
      <header className="border-b border-border">
        <Container className="py-9 sm:py-16 lg:py-32">
          <Eyebrow>{project.category}</Eyebrow>
          <h1 className="mt-4 max-w-5xl text-[clamp(2.5rem,9vw,3.125rem)] sm:mt-6 font-semibold tracking-[-0.055em] sm:text-6xl lg:text-8xl lg:leading-[0.95]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg font-medium leading-7 sm:mt-6 sm:leading-8 tracking-tight sm:text-2xl">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8 text-fg-secondary">
            {project.summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:mt-10 sm:gap-3 text-sm text-fg-secondary">
            <span className="rounded-full border border-border px-3 py-1.5">{project.status}</span>
            {project.started ? (
              <span className="rounded-full border border-border px-3 py-1.5">
                {labels.started} {project.started}
              </span>
            ) : null}
          </div>
        </Container>
      </header>

      {project.media?.[0] ? (
        <section className="border-b border-border">
          <Container className="py-5 sm:py-10 lg:py-16">
            <ProjectMedia media={project.media[0]} priority />
          </Container>
        </section>
      ) : null}

      <ContentSection title={labels.overview} items={project.overview} />

      {project.problem ? <CardSection title={labels.problem} items={project.problem} /> : null}

      {project.architecture ? (
        <ContentSection title={labels.architecture} items={project.architecture} />
      ) : null}

      {project.capabilities ? (
        <CardSection title={labels.capabilities} items={project.capabilities} discovery="project-capabilities" />
      ) : null}

      {project.engineering ? (
        <CardSection title={labels.engineering} items={project.engineering} />
      ) : null}

      {project.challenges ? (
        <CardSection title={labels.challenges} items={project.challenges} />
      ) : null}

      {project.lessons ? (
        <CardSection title={labels.lessons} items={project.lessons} />
      ) : null}

      {project.roadmap ? <CardSection title={labels.roadmap} items={project.roadmap} /> : null}

      <section className="border-b border-border">
        <Container className="grid gap-4 py-9 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-12 lg:py-24">
          <Eyebrow>{labels.technology}</Eyebrow>
          <div className="site-grid sm:grid-cols-2">
            {project.technologies.map((technology) => (
              <div
                key={technology.name}
                className="rounded-sm border border-border bg-surface p-4 transition-colors sm:p-5 hover:border-fg-muted"
              >
                <div className="flex items-center gap-3">
                  <TechnologyIcon
                    name={technology.name}
                    className="size-5 shrink-0"
                  />
                  <span className="min-w-0 font-medium [overflow-wrap:anywhere]">{technology.name}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-fg-secondary">
                  {technology.purpose}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

    </article>
  );
}
