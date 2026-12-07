import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Alvador Eagle logo: the phoenix mark + wordmark.
 * public/brand/logo.png is the transparent, cropped version of the artwork
 * (the untouched original is kept as logo-original.png).
 */
export function Logo({ className, showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2 font-display text-lg font-bold tracking-tight", className)}>
      <Image
        src="/brand/logo.png"
        alt={showName ? "" : "Alvador Eagle"}
        width={946}
        height={1004}
        priority
        className="h-10 w-auto shrink-0 drop-shadow-sm"
      />
      {showName && <span>Alvador Eagle</span>}
    </span>
  );
}
