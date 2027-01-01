import Image from "next/image";

export function Logo({ size = 40, wordmark = true }: { size?: number; wordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className="relative shrink-0 overflow-hidden rounded-full border-2 border-brass shadow-[3px_3px_0_var(--abyss)]"
        style={{ width: size, height: size }}
      >
        <Image src="/brand/logo.webp" alt="" width={size * 2} height={size * 2} className="h-full w-full object-cover" priority />
      </span>
      {wordmark && (
        <span className="display text-[1.55rem] tracking-[0.01em] text-paper">Rift Clans</span>
      )}
    </span>
  );
}
