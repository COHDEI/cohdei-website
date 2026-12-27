import { Plus } from "lucide-react";

export function Disclosure({ title, body }: { title: string; body: string }) {
  return (
    <details className="editorial-disclosure">
      <summary>
        {title}
        <Plus className="shrink-0" size={20} aria-hidden />
      </summary>
      <p className="max-w-prose pb-4 leading-relaxed">{body}</p>
    </details>
  );
}
