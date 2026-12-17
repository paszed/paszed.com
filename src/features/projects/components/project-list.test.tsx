import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Project } from "../types/project";
import type { ProjectsContent } from "../types/projects";
import { trackProjectOpen } from "@/analytics";
import { projects as projectConfig } from "@/config/projects";
import { ProjectList } from "./project-list";

vi.mock("@/analytics", () => ({ trackProjectOpen: vi.fn() }));

const labels: ProjectsContent["labels"] = {
  featured: "Featured",
  viewProject: "View project",
  started: "Started",
  overview: "Overview",
  problem: "Problem",
  architecture: "Architecture",
  capabilities: "Capabilities",
  engineering: "Engineering",
  challenges: "Challenges",
  lessons: "Lessons",
  roadmap: "Roadmap",
  technology: "Technology",
  links: "Links",
};

const project: Project = {
  slug: "argus",
  title: "Argus cockpit",
  tagline: "Operational visibility",
  summary: "A digital systems cockpit.",
  category: "Developer tools",
  status: "In development",
  featured: true,
  overview: ["Overview text"],
  technologies: [
    { name: "Rust", purpose: "Core" },
    { name: "TypeScript", purpose: "Web" },
    { name: "React", purpose: "UI" },
    { name: "Next.js", purpose: "Routing" },
    { name: "Supabase", purpose: "Data" },
    { name: "Cloudflare", purpose: "Infrastructure" },
  ],
};

describe("ProjectList", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders an empty grid without project links", () => {
    const { container } = render(
      <ProjectList projects={[]} locale="en" labels={labels} />,
    );
    expect(container.querySelector(".site-grid")).not.toBeNull();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it.each([
    ["en", "/projects/argus"],
    ["de", "/de/projects/argus"],
    ["hu", "/hu/projects/argus"],
  ] as const)("renders the project link for %s", (locale, href) => {
    render(<ProjectList projects={[project]} locale={locale} labels={labels} />);

    const link = screen.getByRole("link", { name: /Argus cockpit/ });
    expect(link).toHaveAttribute("href", href);
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
    expect(screen.getByRole("heading", { name: "Argus cockpit" })).toBeInTheDocument();
    expect(screen.getByText("A digital systems cockpit.")).toBeInTheDocument();
    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(screen.getByText(/View project/)).toBeInTheDocument();

    fireEvent.click(link);
    expect(trackProjectOpen).toHaveBeenCalledExactlyOnceWith("argus");
  });


  it("renders projects without optional metadata", () => {
    render(
      <ProjectList
        projects={[{ ...project, featured: false, technologies: [] }]}
        locale="en"
        labels={labels}
      />,
    );
    expect(screen.getByRole("link", { name: /Argus cockpit/ })).toBeInTheDocument();
  });

  it("renders and tracks each project independently", () => {
    const second = {
      ...project,
      slug: "human50",
      title: "Human50",
      featured: false,
    };
    render(
      <ProjectList projects={[project, second]} locale="en" labels={labels} />,
    );
    expect(screen.getAllByRole("link")).toHaveLength(2);
    fireEvent.click(screen.getByRole("link", { name: /Human50/ }));
    expect(trackProjectOpen).toHaveBeenCalledExactlyOnceWith("human50");
  });
});

describe("ProjectList artwork variants", () => {
  const variants = [
    ["feedchamps", "h-[65%]", "w-auto"],
    ["notafund", "h-auto", "w-[84%]"],
  ] as const;

  it.each(variants)("renders the correct artwork for %s", (slug, height, width) => {
    const config = projectConfig[slug];

    render(
      <ProjectList
        projects={[{ ...project, ...config, title: slug }]}
        locale="en"
        labels={labels}
      />,
    );

    const artwork = screen.getAllByRole("img", {
      name: `${slug} brand artwork`,
    });

    expect(artwork).toHaveLength(2);

    const dark = artwork.find((image) =>
      image.classList.contains("project-artwork-dark"),
    );
    const light = artwork.find((image) =>
      image.classList.contains("project-artwork-light"),
    );

    expect(new URL(dark!.getAttribute("src")!, document.baseURI).href)
      .toBe(new URL(config.artwork!, document.baseURI).href);
    expect(new URL(light!.getAttribute("src")!, document.baseURI).href)
      .toBe(new URL(config.artworkLight!, document.baseURI).href);
    expect(dark).toHaveClass(height, width);
    expect(light).toHaveClass(height, width);
    expect(light).toHaveAttribute("loading", "eager");
    expect(screen.getByRole("link")).toHaveAttribute("href", config.website);
    expect(screen.getByRole("link")).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link")).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders artwork for projects beyond the priority positions", () => {
    render(
      <ProjectList
        projects={[
          { ...project, ...projectConfig.feedchamps },
          { ...project, ...projectConfig.notafund },
          {
            ...project,
            slug: "third-project",
            title: "Third project",
            artwork: "/projects/feedchamps.svg",
            artworkLight: "/projects/feedchamps-light.svg",
          },
        ]}
        locale="en"
        labels={labels}
      />,
    );

    expect(screen.getAllByRole("link")).toHaveLength(3);
    const artwork = screen.getAllByRole("img", {
      name: "Third project brand artwork",
    });

    expect(artwork).toHaveLength(2);

    const light = artwork.find((image) =>
      image.classList.contains("project-artwork-light"),
    );

    expect(light).toHaveAttribute("loading", "lazy");
  });
});

it("uses default sizing for light artwork without a custom class", () => {
  render(
    <ProjectList
      projects={[{ ...project, artworkLight: "/brand/mark.svg" }]}
      locale="en"
      labels={labels}
    />,
  );
  const artwork = screen.getByAltText("Argus cockpit brand artwork");
  expect(artwork).toHaveClass("project-artwork-light", "h-[65%]", "w-auto");
});

it("renders single artwork without theme-specific visibility classes", () => {
  render(
    <ProjectList
      projects={[{ ...project, artwork: "/brand/mark.svg" }]}
      locale="en"
      labels={labels}
    />,
  );

  const artwork = screen.getByAltText("Argus cockpit brand artwork");

  expect(artwork).toHaveClass("h-[65%]", "w-auto");
  expect(artwork).not.toHaveClass("project-artwork-dark");
  expect(artwork).not.toHaveClass("project-artwork-light");
  expect(screen.getAllByRole("img")).toHaveLength(1);
});

it("renders single artwork without theme-specific visibility classes", () => {
  render(
    <ProjectList
      projects={[{ ...project, artwork: "/brand/mark.svg" }]}
      locale="en"
      labels={labels}
    />,
  );

  const artwork = screen.getByAltText("Argus cockpit brand artwork");

  expect(artwork).toHaveClass("h-[65%]", "w-auto");
  expect(artwork).not.toHaveClass("project-artwork-dark");
  expect(artwork).not.toHaveClass("project-artwork-light");
  expect(screen.getAllByRole("img")).toHaveLength(1);
});
