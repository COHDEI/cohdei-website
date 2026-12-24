import { notFound } from "next/navigation";
import { contentRepository } from "@/content/repositories/content-repository";

export default async function ProjectsPage() {
  const projects = await contentRepository.getPublishedProjects();
  if (projects.length === 0) notFound();
  return null;
}
