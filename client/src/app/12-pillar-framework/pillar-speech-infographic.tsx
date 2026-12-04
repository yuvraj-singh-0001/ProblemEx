import Link from "next/link";

export type SubPillarItem = {
  title: string;
  detail?: string;
};

const accents = [
  "#5aa5cd", "#2fa38c", "#5889c8", "#1fa185", "#e88463", "#7d4f92",
  "#6cb5d4", "#f58e6b", "#2e96aa", "#df8b39", "#1b8e77", "#5d7fd1",
];

export default function PillarSpeechInfographic({
  title,
  index,
  detailHref,
}: {
  title: string;
  subPillars: SubPillarItem[];
  index: number;
  detailHref: string;
}) {
  const accent = accents[index % accents.length];
  const displayTitle = title.replace(/^Pillar\s+/, "");

  return (
    <Link
      aria-label={`Open ${displayTitle}`}
      className="group relative mx-auto flex min-h-20 w-full max-w-[31rem] items-center justify-center rounded-full px-7 py-4 text-center text-white shadow-[0_10px_24px_rgba(16,43,80,0.12)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(16,43,80,0.17)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/70 sm:min-h-24 sm:px-9 sm:py-5"
      style={{ backgroundColor: accent }}
      href={detailHref}
    >
      <span className="min-w-0 text-balance text-[17px] font-bold leading-snug sm:text-lg lg:text-[18px] xl:text-xl">
        {displayTitle}
      </span>
      <span
        aria-hidden="true"
        className="ml-3 flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-1"
      >
        <svg className="size-4" fill="none" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </span>
    </Link>
  );
}
