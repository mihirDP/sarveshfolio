import { Suspense } from "react";
import { Metadata } from "next";
import { fetchProjectBySlug, fetchProjects } from "@/lib/projects";
import { notFound } from "next/navigation";
import ProjectPage from "./ProjectPage";

// Generate static params for all projects
export async function generateStaticParams() {
  const projects = await fetchProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await fetchProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found | Mihir Patil",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: `${project.title} | Mihir Patil`,
    description: project.description.slice(0, 160),
  };
}

export default async function ProjectSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await fetchProjectBySlug(params.slug);

  // If project not found, show 404
  if (!project) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading project...</div>}>
      <ProjectPage project={project} />
    </Suspense>
  );
}