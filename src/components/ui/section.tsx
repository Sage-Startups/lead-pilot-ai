import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/** Consistent page section with optional eyebrow, heading and intro copy. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {(eyebrow || title || intro) && (
          <div className="mb-10 max-w-3xl sm:mb-14">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-glow-400 uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
