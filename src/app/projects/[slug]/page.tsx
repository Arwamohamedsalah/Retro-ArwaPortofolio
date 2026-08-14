import { notFound } from "next/navigation";
import { getOwnProject, ownProjects } from "@/lib/data";
import { ProjectCase } from "@/components/retro/ProjectCase";
import type { Metadata } from "next";

type Params = { slug: string };

export function generateStaticParams() {
  return ownProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getOwnProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Arwa Mohamed Salah`,
    description: project.idea,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getOwnProject(slug);
  if (!project) notFound();
  return <ProjectCase project={project} />;
}
