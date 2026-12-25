import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_DATA, type ProjectPreview } from "@/data/portfolio";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === slug);

  if (!project) {
    return {
      title: "Project Not Found — Meghana N",
    };
  }

  const leadPreview = project.previews[0] as ProjectPreview | undefined;
  const cover = leadPreview?.src;

  return {
    title: `${project.title} — Case Study | Meghana N`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.shortDescription,
      type: "article",
      ...(cover ? { images: [{ url: cover, alt: leadPreview?.alt ?? project.title }] } : {}),
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const projects = PORTFOLIO_DATA.projects;
  const idx = projects.findIndex((p) => p.id === slug);

  if (idx === -1) {
    notFound();
  }

  const project = projects[idx];
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <CaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
