"use client";

import { DottedSurface } from "@/components/ui/dotted-surface";
import { cn } from "@/lib/utils";

/**
 * Reference layout: full-viewport dotted field with centered label.
 * Use inside a `relative` parent (or pass `fixed inset-0` on DottedSurface).
 */
export function DottedSurfaceDemo() {
  return (
    <div className="relative min-h-screen w-full">
      <DottedSurface className="fixed inset-0 z-0" />
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-10 left-1/2 size-full max-h-[28rem] max-w-[42rem] -translate-x-1/2 rounded-full",
            "bg-[radial-gradient(ellipse_at_center,rgba(233,237,255,0.12),transparent_55%)]",
            "blur-[30px]",
          )}
        />
        <h1 className="display-font text-center text-4xl font-semibold text-foreground md:text-5xl">
          Dotted Surface
        </h1>
      </div>
    </div>
  );
}
