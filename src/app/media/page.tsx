import { notFound } from "next/navigation";
import { contentRepository } from "@/content/repositories/content-repository";

export default async function MediaPage() {
  const media = await contentRepository.getApprovedMedia();
  if (media.length === 0) notFound();
  return null;
}
