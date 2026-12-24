import { notFound } from "next/navigation";
import { contentRepository } from "@/content/repositories/content-repository";

export const dynamicParams = false;

export async function generateStaticParams() {
  const stories = await contentRepository.getPublishedStories();
  if (stories.length === 0) {
    return [{ slug: "__unpublished__" }];
  }
  return stories.map((story) => ({ slug: story.slug }));
}

export default async function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await contentRepository.getStoryBySlug(slug);
  if (!story) notFound();
  return null;
}
