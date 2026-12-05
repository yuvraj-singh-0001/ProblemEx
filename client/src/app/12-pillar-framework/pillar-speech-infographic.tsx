import Image from "next/image";
import Link from "next/link";

export type SubPillarItem = {
  title: string;
  detail?: string;
};

const gradients = [
  "linear-gradient(180deg, #719bb4 0%, #3d6b89 42%, #294b67 100%)",
  "linear-gradient(180deg, #72a99e 0%, #3b7b70 44%, #28594f 100%)",
  "linear-gradient(180deg, #8296b3 0%, #536b8d 45%, #384d6c 100%)",
  "linear-gradient(180deg, #b27d8d 0%, #89566a 46%, #633c50 100%)",
  "linear-gradient(180deg, #ad8b7b 0%, #80604f 46%, #5e463b 100%)",
  "linear-gradient(180deg, #9a8caf 0%, #706184 45%, #51445f 100%)",
  "linear-gradient(180deg, #73a1aa 0%, #477880 45%, #315861 100%)",
  "linear-gradient(180deg, #b39a69 0%, #887345 45%, #63542f 100%)",
  "linear-gradient(180deg, #6e9c91 0%, #3f7468 45%, #2a554c 100%)",
  "linear-gradient(180deg, #b17f76 0%, #89584f 45%, #643e39 100%)",
  "linear-gradient(180deg, #7b9c78 0%, #527451 45%, #39563a 100%)",
  "linear-gradient(180deg, #7e98bb 0%, #526e96 45%, #384f73 100%)",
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
  const gradient = gradients[index % gradients.length];
  const displayTitle = title.replace(/^Pillar\s+\d+\.\s*/, "");
  const hasLongTitle = displayTitle.length > 48;

  return (
    <Link
      aria-label={`Open ${displayTitle}`}
      className="pillar-gloss-sheen group relative mx-auto flex h-24 w-full max-w-[34rem] items-center justify-between overflow-hidden rounded-full border border-white/55 px-3 py-3 pl-[6.6rem] text-left text-white shadow-[0_6px_0_rgba(19,34,48,0.4),0_15px_20px_rgba(18,39,67,0.24),inset_0_2px_2px_rgba(255,255,255,0.8),inset_0_-7px_10px_rgba(0,0,0,0.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_4px_0_rgba(19,34,48,0.38),0_19px_25px_rgba(18,39,67,0.3),inset_0_2px_2px_rgba(255,255,255,0.88),inset_0_-7px_10px_rgba(0,0,0,0.26)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d9c28b]/70 sm:h-28 sm:px-5 sm:pl-32 sm:py-4"
      style={{ backgroundImage: gradient, animationDelay: `${index * -230}ms` }}
      href={detailHref}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-full border border-white/30 shadow-[inset_0_3px_6px_rgba(255,255,255,0.3),inset_0_-3px_5px_rgba(0,0,0,0.14)]" />
      <Image
        alt=""
        className="absolute left-0 z-10 size-24 rounded-full object-cover shadow-[0_5px_12px_rgba(0,0,0,0.3)] sm:size-28"
        height={112}
        src="/ttt-logo.png"
        width={80}
      />
      <span className="relative z-10 flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4">
        <span className="shrink-0 text-[18px] font-black leading-tight tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:text-xl lg:text-[22px]">{index + 1}.</span>
        <span className={`min-w-0 flex-1 pr-1 text-left font-extrabold leading-[1.3] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] ${hasLongTitle ? "text-base tracking-normal sm:text-lg lg:text-[19px]" : "text-[18px] tracking-wide sm:text-xl lg:text-[22px]"}`}>
          {displayTitle}
        </span>
      </span>
      <span aria-hidden="true" className="relative z-10 ml-2 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 shadow-[inset_0_2px_4px_rgba(255,255,255,0.25)] transition-transform duration-300 group-hover:translate-x-1 sm:ml-3 sm:size-8">
        <svg className="size-3.5" fill="none" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </svg>
      </span>
    </Link>
  );
}
