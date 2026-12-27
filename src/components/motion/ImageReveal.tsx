import { cn } from "@/lib/utilities/cn";

export function ImageReveal({
  children,
  className,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  return (
    <div className={cn("image-reveal media-frame", immediate && "is-immediate", className)}>
      {children}
    </div>
  );
}
