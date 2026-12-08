import type { ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./use-in-view";

export function Reveal({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string | undefined; as?: ElementType }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return <Tag ref={ref} className={cn(className, inView && "in-view")}>{children}</Tag>;
}

/** Two-weight headline: strong part 800, soft part 300, each line revealed by mask slide-up. */
export function TwoWeight({ strong, soft, as: Tag = "h2", className, wrapperClassName }: { strong: string; soft: string; as?: ElementType; className?: string; wrapperClassName?: string }) {
  return (
    <Reveal className={cn("min-w-0 w-full", wrapperClassName)}>
      <Tag className={cn("headline-safe", className)}>
        <span className="line-mask"><span className="font-extrabold">{strong}</span></span>
        <span className="line-mask"><span className="font-light">{soft}</span></span>
      </Tag>
    </Reveal>
  );
}

export function LevelLine({ className }: { className?: string }) {
  return <Reveal className={className}><div className="level-line" /></Reveal>;
}
