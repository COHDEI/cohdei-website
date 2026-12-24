import { notFound } from "next/navigation";
import { contentRepository } from "@/content/repositories/content-repository";

export default async function StoriesPage() {
  const stories = await contentRepository.getPublishedStories();
  if (stories.length === 0) notFound();
  return null;
}
