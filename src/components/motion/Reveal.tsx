import { cn } from "@/lib/utilities/cn";

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("reveal", className)}>
      {children}
    </div>
  );
}
