import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
}

export function GlitchText({ text, className, as: Component = "h1" }: GlitchTextProps) {
  return (
    <div className="relative inline-block group">
      <Component className={cn("relative z-10", className)}>
        {text}
      </Component>
      <Component 
        className={cn("absolute top-0 left-0 -z-10 opacity-0 group-hover:opacity-70 group-hover:animate-pulse text-primary translate-x-[2px]", className)}
        aria-hidden="true"
      >
        {text}
      </Component>
      <Component 
        className={cn("absolute top-0 left-0 -z-10 opacity-0 group-hover:opacity-70 group-hover:animate-pulse text-secondary -translate-x-[2px]", className)}
        aria-hidden="true"
      >
        {text}
      </Component>
    </div>
  );
}
