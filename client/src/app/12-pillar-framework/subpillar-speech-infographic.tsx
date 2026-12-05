import React from "react";

import Link from "next/link";

export type SubPillarItem = {
  title: string;
  detail?: string;
};

type SubPillarPalette = {
  bg: string;
  text: string;
};

type PillarColorTheme = {
  topBg: string;
  connector: string;
  subs: SubPillarPalette[];
};

const pillarColorThemes: PillarColorTheme[] = [
  // Pillar 1: Financial, Banking & Consumer
  {
    topBg: "#5aa5cd",
    connector: "#5aa5cd",
    subs: [
      { bg: "#35b4c3", text: "#0f172a" },
      { bg: "#4e7cc7", text: "#ffffff" },
    ],
  },
  // Pillar 2: Legal & Rights
  {
    topBg: "#2fa38c",
    connector: "#48b6a2",
    subs: [
      { bg: "#4dc39d", text: "#0f172a" },
      { bg: "#2b5e82", text: "#ffffff" },
    ],
  },
  // Pillar 3: Digital, Technology, AI & Online Conduct
  {
    topBg: "#5889c8",
    connector: "#5889c8",
    subs: [
      { bg: "#3eb8cf", text: "#0f172a" },
      { bg: "#5d6dc4", text: "#ffffff" },
      { bg: "#179278", text: "#ffffff" },
    ],
  },
  // Pillar 4: Health & Medical Emergency
  {
    topBg: "#1fa185",
    connector: "#42b9a0",
    subs: [
      { bg: "#4dc9b2", text: "#0f172a" },
      { bg: "#3283be", text: "#ffffff" },
      { bg: "#7e468a", text: "#ffffff" },
    ],
  },
  // Pillar 5: Personal Safety, Security & Emergency
  {
    topBg: "#e88463",
    connector: "#53b8ba",
    subs: [
      { bg: "#f3a858", text: "#0f172a" },
      { bg: "#385a82", text: "#ffffff" },
    ],
  },
  // Pillar 6: Cultural, Social & Interpersonal
  {
    topBg: "#7d4f92",
    connector: "#63a3b8",
    subs: [
      { bg: "#34b4a7", text: "#0f172a" },
      { bg: "#e4722c", text: "#ffffff" },
    ],
  },
  // Pillar 7: Mental Health (Exact palette from reference image)
  {
    topBg: "#6cb5d4",
    connector: "#6cb5d4",
    subs: [
      { bg: "#44b3c8", text: "#0f172a" },
      { bg: "#6587d1", text: "#ffffff" },
    ],
  },
  // Pillar 8: Government & Public Services
  {
    topBg: "#f58e6b",
    connector: "#59bec1",
    subs: [
      { bg: "#1eb98a", text: "#0f172a" },
      { bg: "#6b1d65", text: "#ffffff" },
    ],
  },
  // Pillar 9: Everyday Living & Mobility
  {
    topBg: "#2e96aa",
    connector: "#4cb4c4",
    subs: [
      { bg: "#3ec1b2", text: "#0f172a" },
      { bg: "#4363a6", text: "#ffffff" },
    ],
  },
  // Pillar 10: Personality Development & Self-Awareness
  {
    topBg: "#df8b39",
    connector: "#55b1c4",
    subs: [
      { bg: "#46b7cc", text: "#0f172a" },
      { bg: "#178b6e", text: "#ffffff" },
      { bg: "#6476c7", text: "#ffffff" },
    ],
  },
  // Pillar 11: Academics / Workplace & Career
  {
    topBg: "#1b8e77",
    connector: "#49b39f",
    subs: [
      { bg: "#55c6a8", text: "#0f172a" },
      { bg: "#3572b8", text: "#ffffff" },
      { bg: "#783f8e", text: "#ffffff" },
    ],
  },
  // Pillar 12: Family Life & Dynamics
  {
    topBg: "#5d7fd1",
    connector: "#5d7fd1",
    subs: [
      { bg: "#43b9cc", text: "#0f172a" },
      { bg: "#29b583", text: "#0f172a" },
      { bg: "#5e74c8", text: "#ffffff" },
      { bg: "#eb895d", text: "#ffffff" },
      { bg: "#6d296a", text: "#ffffff" },
    ],
  },
];

function PillarLineIcon({ label, className = "" }: { label: string; className?: string }) {
  const text = label.toLowerCase();
  const kind =
    text.includes("financial") || text.includes("banking") || text.includes("finance")
      ? "bank"
      : text.includes("consumer") || text.includes("marketplace")
        ? "cart"
        : text.includes("contract") || text.includes("notice") || text.includes("procedure")
          ? "document"
          : text.includes("legal") || text.includes("rights") || text.includes("law enforcement")
            ? "scales"
            : text.includes("cybersecurity") || text.includes("fraud") || text.includes("protection") || text.includes("security")
              ? "shield"
              : text.includes("digital") || text.includes("technology") || text.includes("gadget") || text.includes("ai usage")
                ? "device"
                : text.includes("addiction") || text.includes("behavioural") || text.includes("emotional") || text.includes("stigma") || text.includes("crisis coping")
                  ? "brainScales"
                  : text.includes("mental") || text.includes("psychological") || text.includes("help-seeking")
                    ? "headHeart"
                    : text.includes("medical") || text.includes("health") || text.includes("nutrition") || text.includes("illness")
                      ? "medical"
                      : text.includes("accident") || text.includes("disaster") || text.includes("emergency") || text.includes("harassment")
                        ? "shield"
                        : text.includes("cultural") || text.includes("religious") || text.includes("social") || text.includes("interpersonal")
                          ? "people"
                          : text.includes("government") || text.includes("public service")
                            ? "govPillar"
                            : text.includes("institution") || text.includes("organisation") || text.includes("private")
                              ? "building"
                              : text.includes("home") || text.includes("property") || text.includes("household")
                                ? "home"
                                : text.includes("travel") || text.includes("transport") || text.includes("mobility")
                                  ? "travel"
                                  : text.includes("communication") || text.includes("speaking") || text.includes("presentation")
                                    ? "speech"
                                    : text.includes("personality") || text.includes("self-awareness") || text.includes("self-esteem") || text.includes("peer")
                                      ? "person"
                                      : text.includes("academic") || text.includes("student") || text.includes("career") || text.includes("skill development")
                                        ? "book"
                                        : text.includes("workplace") || text.includes("employment") || text.includes("professional")
                                          ? "briefcase"
                                          : text.includes("family") || text.includes("marriage") || text.includes("partner")
                                            ? "family"
                                            : "people";

  const common = {
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.4,
  };

  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" {...common}>
      {kind === "headHeart" && (
        <>
          <path d="M9.2 19.5v-2.2c0-.7-.4-1.3-1-1.7-1.4-.9-2.2-2.5-2.2-4.4A5.8 5.8 0 0 1 11.8 5.4c3.2 0 5.6 2.1 6.1 5 .2.9.6 1.6 1.2 2.2l.4.4c.3.3.2.9-.3 1.1l-.9.3v2.3c0 1.1-.8 1.9-1.9 1.9h-1.8v1.8" />
          <path d="M12.2 12.6s-2-1.3-2-2.7a1.15 1.15 0 0 1 2-.8 1.15 1.15 0 0 1 2 .8c0 1.4-2 2.7-2 2.7Z" />
        </>
      )}
      {kind === "brainScales" && (
        <>
          <path d="M9.5 4.8a2.8 2.8 0 0 0-3.2 2.2A2.5 2.5 0 0 0 4.5 9.5a2.6 2.6 0 0 0 1.2 4.7c0 1.4 1.1 2.4 2.4 2.4h1.4V4.8Z" />
          <path d="M14.5 4.8a2.8 2.8 0 0 1 3.2 2.2 2.5 2.5 0 0 1 1.8 2.5 2.6 2.6 0 0 1-1.2 4.7c0 1.4-1.1 2.4-2.4 2.4h-1.4V4.8Z" />
          <path d="M12 6.5V19M8.5 19h7M7.5 9.5h9M7.5 9.5l-1.5 3h3l-1.5-3Zm9 0-1.5 3h3l-1.5-3Z" />
        </>
      )}
      {kind === "govPillar" && (
        <>
          <path d="M5 6h14M6.5 8.5h11M8 8.5V18m4-9.5V18m4-9.5V18M5.5 18h13M4 20h16M7.5 6C7.5 4.6 8.5 4 9.5 4h5c1 0 2 .6 2 2" />
        </>
      )}
      {kind === "cart" && (
        <>
          <path d="M3 4h2l2.2 11.5h11L21 8H6" />
          <circle cx="9" cy="19.5" r="1.5" />
          <circle cx="18" cy="19.5" r="1.5" />
          <path d="M8 11h11M11 8.5l1 7M16 8.5l-1 7" />
        </>
      )}
      {kind === "bank" && (
        <path d="M3 8h18M5 8v10m4-10v10m6-10v10m4-10v10M3 19h18M2 21h20M4 6l8-4 8 4" />
      )}
      {kind === "building" && (
        <>
          <path d="M3 21h18M5 21V6h8v15M13 10h6v11M8 9h2m-2 3h2m-2 3h2m6-2h2m-2 3h2" />
          <path d="M9 21v-3h2v3" />
        </>
      )}
      {kind === "scales" && (
        <path d="M12 3v18M5 6h14M7 6l-4 7h8L7 6Zm10 0-4 7h8l-4-7ZM5 21h14" />
      )}
      {kind === "document" && (
        <path d="M7 3h7l4 4v14H7zM14 3v5h5M10 12h5M10 16h5" />
      )}
      {kind === "device" && (
        <>
          <rect x="4" y="3" width="16" height="14" rx="2" />
          <path d="M2 21h20M9 17v4m6-4v4" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
      {kind === "shield" && (
        <>
          <path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </>
      )}
      {kind === "medical" && (
        <>
          <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
          <path d="M12 9v6m-3-3h6" />
        </>
      )}
      {kind === "people" && (
        <>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M3 20c.3-3.5 2.3-5.5 6-5.5s5.7 2 6 5.5M15 15c3.6-.5 5.7 1.3 6 4" />
        </>
      )}
      {kind === "home" && (
        <path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-7h4v7" />
      )}
      {kind === "travel" && (
        <>
          <path d="M3 15h18l-2-6H6l-3 6Zm2 0v3h14v-3M7 18v2m10-2v2" />
          <circle cx="7" cy="15" r="1" />
          <circle cx="17" cy="15" r="1" />
        </>
      )}
      {kind === "speech" && (
        <>
          <path d="M4 5h16v11H9l-5 4V5Z" />
          <path d="M8 9h8M8 12h5" />
        </>
      )}
      {kind === "person" && (
        <>
          <circle cx="12" cy="7" r="4" />
          <path d="M4 21c.5-5 3.2-7.5 8-7.5s7.5 2.5 8 7.5" />
        </>
      )}
      {kind === "book" && (
        <path d="M3 5.5c3.5-1.5 6.5-.8 9 1.5v14c-2.5-2.3-5.5-3-9-1.5v-14Zm18 0c-3.5-1.5-6.5-.8-9 1.5v14c2.5-2.3 5.5-3 9-1.5v-14Z" />
      )}
      {kind === "briefcase" && (
        <>
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <path d="M8 8V5h8v3M3 13h18m-11 0v2h4v-2" />
        </>
      )}
      {kind === "family" && (
        <>
          <circle cx="8" cy="8" r="3" />
          <circle cx="16" cy="8" r="3" />
          <path d="M2.5 20c.3-4 2.2-6 5.5-6s5.2 2 5.5 6m-1 0c.3-4 2.2-6 5.5-6s5.2 2 5.5 6" />
        </>
      )}
    </svg>
  );
}

function SpeechBubbleCard({
  item,
  palette,
  circleSide,
  href,
}: {
  item: SubPillarItem;
  palette: SubPillarPalette;
  circleSide: "left" | "right";
  href: string;
}) {
  return (
    <div className="group relative flex h-full w-full items-stretch">
      <Link
        href={href}
        className={`relative z-10 flex min-h-[6.5rem] w-full items-center rounded-full py-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/60 sm:min-h-[7.5rem] md:min-h-[8rem] md:py-4 ${
          circleSide === "right"
            ? "flex-row pl-5 pr-2 sm:pl-6 md:pl-5 md:pr-2 xl:pl-6"
            : "flex-row-reverse pl-2 pr-5 sm:pr-6 md:pl-2 md:pr-5 xl:pr-6"
        }`}
        style={{
          backgroundColor: palette.bg,
          boxShadow: "0 10px 24px rgba(16, 43, 80, 0.12)",
        }}
      >
        {/* Text Content */}
        <div
          className={`min-w-0 flex-1 py-0.5 ${
            circleSide === "right"
              ? "pr-2 text-right sm:pr-2.5 xl:pr-3"
              : "pl-2 text-left sm:pl-2.5 xl:pl-3"
          }`}
          style={{ color: palette.text }}
        >
          <h3 className="text-pretty text-[16px] font-bold leading-[1.3] sm:text-[17px] md:text-[16.5px] lg:text-[17.5px] xl:text-[19px] 2xl:text-[20px]">
            {item.title}
          </h3>
          {item.detail && (
            <p className="mt-1 text-xs leading-snug opacity-90 sm:text-sm">{item.detail}</p>
          )}
        </div>

        {/* Circular Icon Badge inside Capsule End-Cap */}
        <div className="relative flex h-[3.85rem] w-[3.85rem] shrink-0 items-center justify-center rounded-full sm:h-[4.25rem] sm:w-[4.25rem] md:h-[4.25rem] md:w-[4.25rem]">
          {/* Subtle darker ring halo around white circle */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: `color-mix(in srgb, ${palette.bg} 72%, #0f172a)`,
              opacity: 0.42,
            }}
          />
          {/* White Inner Circle */}
          <span
            aria-hidden="true"
            className="relative z-10 flex h-[3rem] w-[3rem] items-center justify-center rounded-full bg-white text-slate-700 shadow-[inset_0_2px_6px_rgba(15,23,42,0.14),0_3px_10px_rgba(15,23,42,0.16)] sm:h-[3.35rem] sm:w-[3.35rem]"
          >
            <PillarLineIcon className="h-6 w-6 sm:h-7 sm:w-7" label={item.title} />
          </span>
        </div>
      </Link>
    </div>
  );
}

function CurlyPairConnector({
  color,
  hasCenterDrop = false,
  spread = "tight",
}: {
  color: string;
  hasCenterDrop?: boolean;
  spread?: "tight" | "corridor";
}) {
  // md+ circle is 68px (R = 34px), card padding = 8px => 42px from inner edge
  // tight: gap-2 (8px -> half 4px) => center offset 4+42 = 46px -> x = 74 & 166
  // corridor: gap-5 (20px -> half 10px) => center offset 10+42 = 52px -> x = 68 & 172
  const leftX = spread === "tight" ? 74 : 68;
  const rightX = spread === "tight" ? 166 : 172;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none mx-auto hidden h-[38px] w-[240px] overflow-visible md:block"
      viewBox="0 0 240 38"
    >
      <path
        d={`M 120 0 V 8 C 120 17 112 19 98 19 H ${leftX + 12} C ${leftX + 2} 19 ${leftX} 24 ${leftX} 38 M 120 0 V 8 C 120 17 128 19 142 19 H ${rightX - 12} C ${rightX - 2} 19 ${rightX} 24 ${rightX} 38`}
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      {hasCenterDrop && (
        <line
          stroke={color}
          strokeLinecap="round"
          strokeWidth="2.2"
          x1="120"
          x2="120"
          y1="0"
          y2="38"
        />
      )}
    </svg>
  );
}

export default function PillarSpeechInfographic({
  title,
  subPillars,
  index,
  frameworkSlug,
  pillarNumber,
  showPillarTitle = true,
}: {
  title: string;
  subPillars: SubPillarItem[];
  index: number;
  frameworkSlug: string;
  pillarNumber: number;
  showPillarTitle?: boolean;
}) {
  const theme = pillarColorThemes[index % pillarColorThemes.length];
  const displayTitle = title.replace(/^Pillar\s+/, "");
  const count = subPillars.length;

  // Pair chunks for desktop/tablet view (2 per row, optional centered remainder)
  const firstPair = subPillars.slice(0, 2);
  const secondPair = count >= 4 ? subPillars.slice(2, 4) : [];
  const trailingSingle =
    count === 3 ? subPillars[2] : count === 5 ? subPillars[4] : null;
  const trailingIndex = count === 3 ? 2 : 4;
  const hasCenterDrop = count > 2;

  return (
    <section
      aria-label={displayTitle}
      className="mx-auto w-full px-0 py-2"
    >
      {/* Top Parent Pillar Pill */}
      {showPillarTitle && <div className="flex justify-center">
        <div
          className="relative z-10 w-full max-w-[26rem] rounded-full px-7 py-4 text-center text-white shadow-[0_10px_24px_rgba(16,43,80,0.12)] sm:max-w-[30rem] sm:px-9 lg:max-w-[27rem] xl:max-w-[31rem] xl:px-10 xl:py-5"
          style={{ backgroundColor: theme.topBg }}
        >
          <h3 className="text-balance text-[17px] font-bold leading-snug sm:text-lg lg:text-[18px] xl:text-[20px]">
            {displayTitle}
          </h3>
        </div>
      </div>}

      {/* ================================================== */}
      {/* Mobile Layout (< md): Full-Width Speech-Bubble Pills */}
      {/* ================================================== */}
      <div className="relative mt-0 md:hidden">
        {/* Vertical Spine connecting Top Pill through all sub-cards */}
        <div
          aria-hidden="true"
          className="mx-auto h-6 w-[2px]"
          style={{ backgroundColor: theme.connector }}
        />
        <div className="relative mx-auto flex w-full flex-col gap-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-1/2 top-0 z-0 w-[2px] -translate-x-1/2 opacity-65"
            style={{ backgroundColor: theme.connector }}
          />
          {subPillars.map((subPillar, subIdx) => {
            const palette = theme.subs[subIdx % theme.subs.length];
            const circleSide = subIdx % 2 === 0 ? "right" : "left";
            return (
              <div className="relative z-10" key={subPillar.title}>
                <SpeechBubbleCard
                  circleSide={circleSide}
                  href={`/12-pillar-framework/${frameworkSlug}/pillar-${pillarNumber}/subpillar-${subIdx + 1}`}
                  item={subPillar}
                  palette={palette}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================================== */}
      {/* Tablet & Desktop Layout (md+): Exact Image Match   */}
      {/* ================================================== */}
      <div className="relative hidden md:block">
        {/* Curly-Brace Tree Connector from Top Pill */}
        <CurlyPairConnector
          color={theme.connector}
          hasCenterDrop={hasCenterDrop}
          spread={hasCenterDrop ? "corridor" : "tight"}
        />

        {/* Continuous Center Stem for 3 or 5 Sub-Pillars */}
        {hasCenterDrop && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-1/2 top-[36px] z-0 w-[2.2px] -translate-x-1/2"
            style={{ backgroundColor: theme.connector }}
          />
        )}

        {/* Row 1: Sub-Pillars 1 & 2 (Mirrored Pair) */}
        <div
          className={`relative z-10 grid grid-cols-2 items-stretch ${
            hasCenterDrop ? "gap-5" : "gap-2"
          }`}
        >
          {firstPair.map((subPillar, subIdx) => (
            <SpeechBubbleCard
              circleSide={subIdx === 0 ? "right" : "left"}
              href={`/12-pillar-framework/${frameworkSlug}/pillar-${pillarNumber}/subpillar-${subIdx + 1}`}
              item={subPillar}
              key={subPillar.title}
              palette={theme.subs[subIdx % theme.subs.length]}
            />
          ))}
        </div>

        {/* Row 2 (when 4 or 5 Sub-Pillars): Sub-Pillars 3 & 4 */}
        {secondPair.length > 0 && (
          <div className="relative z-10 mt-3">
            {/* Branch tee from center spine to Row 2 cards */}
            <svg
              aria-hidden="true"
              className="pointer-events-none mx-auto block h-[28px] w-[240px] overflow-visible"
              viewBox="0 0 240 28"
            >
              <path
                d="M 120 0 C 120 10 112 12 98 12 H 80 C 70 12 68 17 68 28 M 120 0 C 120 10 128 12 142 12 H 160 C 170 12 172 17 172 28"
                fill="none"
                stroke={theme.connector}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
              />
            </svg>
            <div className="grid grid-cols-2 items-stretch gap-5">
              {secondPair.map((subPillar, idx) => {
                const subIdx = idx + 2;
                return (
                  <SpeechBubbleCard
                    circleSide={idx === 0 ? "right" : "left"}
                    href={`/12-pillar-framework/${frameworkSlug}/pillar-${pillarNumber}/subpillar-${idx + 3}`}
                    item={subPillar}
                    key={subPillar.title}
                    palette={theme.subs[subIdx % theme.subs.length]}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Trailing Centered Card (for 3 or 5 Sub-Pillars) */}
        {trailingSingle && (
          <div className="relative z-10 mt-6 flex flex-col items-center">
            <div className="w-full max-w-[26rem] xl:max-w-[29rem]">
              <SpeechBubbleCard
                circleSide="left"
                href={`/12-pillar-framework/${frameworkSlug}/pillar-${pillarNumber}/subpillar-${trailingIndex + 1}`}
                item={trailingSingle}
                palette={theme.subs[trailingIndex % theme.subs.length]}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
