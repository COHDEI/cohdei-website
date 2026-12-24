import { notFound } from "next/navigation";
import { contentRepository } from "@/content/repositories/content-repository";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await contentRepository.getPublishedProjects();
  if (projects.length === 0) {
    return [{ slug: "__unpublished__" }];
  }
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await contentRepository.getProjectBySlug(slug);
  if (!project) notFound();
  return null;
}
