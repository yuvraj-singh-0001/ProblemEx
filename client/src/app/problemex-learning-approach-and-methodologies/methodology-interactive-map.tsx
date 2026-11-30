"use client";

import React from "react";

const methodologyAccents = [
  "#147b4b", // 1. Stories - Green
  "#159497", // 2. Discussions - Teal
  "#ed1c24", // 3. Decision - Red
  "#d99b16", // 4. Demonstrations - Gold
  "#147b4b", // 5. Role Plays - Green
  "#159497", // 6. Hands-On - Teal
  "#ed1c24", // 7. Experiential - Red
  "#d99b16", // 8. Collaborative - Gold
  "#147b4b", // 9. Feedback - Green
];

const methodologyMapLabels = [
  "Learning Through Real-Life Stories",
  "Interactive Discussions",
  "Decision-Making",
  "Demonstrations",
  "Role Plays",
  "Hands-On Activities",
  "Experiential Learning",
  "Collaborative Learning",
  "Feedback & Reflection",
];

const methodologyIcons = [
  <><path d="M12 6.2C9.2 4.5 6.1 4.4 3.5 5.7v12.6c2.6-1.3 5.7-1.2 8.5.5 2.8-1.7 5.9-1.8 8.5-.5V5.7c-2.6-1.3-5.7-1.2-8.5.5Z" /><path d="M12 6.2v12.6M6.5 8.5c1.2-.3 2.3-.2 3.3.2M15.5 8.7c1-.4 2.1-.5 3.3-.2M6.5 11c1.2-.3 2.3-.2 3.3.2M15.5 11.2c1-.4 2.1-.5 3.3-.2" /></>,
  <><path d="M4 5.5h10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9l-4.5 3v-3.2A3 3 0 0 1 2 12.5v-4a3 3 0 0 1 2-3Z" /><path d="M17 9h2a3 3 0 0 1 3 3v3a3 3 0 0 1-2 2.8V20l-3-2" /><path d="M6 9h7M6 12h5" /></>,
  <><path d="M8 17.5h8M9 20h6M8.4 14.5a7 7 0 1 1 7.2 0c-.8.5-1.3 1.2-1.5 2h-4.2c-.2-.8-.7-1.5-1.5-2Z" /><path d="M12 3v2M4.9 5.9l1.4 1.4M19.1 5.9l-1.4 1.4M4 12h2" /></>,
  <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 21h8M12 16v5M6.5 8h7M6.5 11h4" /><circle cx="17.5" cy="9" r="1.5" /><path d="M15.5 14c.5-1.2 1.2-1.8 2-1.8s1.5.6 2 1.8" /></>,
  <><path d="M3.5 6 11 4v8c0 4-2.1 6.5-4 6.5S3 16 3 12V6ZM13 5l8 2v6c0 3.5-2.2 6-4 6s-4-2.5-4-6V5Z" /><path d="m5.5 10 1.2.8M9 10.8l1.2-.8M6 14c1 .8 2 .8 3 0m5.5-2.8 1.2-.8m2.3.8 1.2.8m-4 2c1 .8 2 .8 3 0" /></>,
  <><path d="M6.5 9h11a4.5 4.5 0 0 1 4.3 5.8l-.6 2a2.5 2.5 0 0 1-4.1 1.1l-2-1.8H9l-2 1.8a2.5 2.5 0 0 1-4.1-1.1l-.6-2A4.5 4.5 0 0 1 6.5 9Z" /><path d="M7 12v4M5 14h4M16.5 12.5h.1M19 15h.1" /></>,
  <><path d="m3 19 5.5-8 3.2 4 3.3-6 6 10H3Z" /><path d="M15 5V2l5 1.5-5 1.5ZM15 5v4" /></>,
  <><circle cx="12" cy="7" r="3" /><circle cx="5" cy="9" r="2.2" /><circle cx="19" cy="9" r="2.2" /><path d="M6 20v-2a6 6 0 0 1 12 0v2H6ZM1.8 19v-1.2a3.2 3.2 0 0 1 3.1-3.2M22.2 19v-1.2a3.2 3.2 0 0 0-3.1-3.2" /></>,
  <><path d="M4 5.5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 3v-3H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" /><path d="m12 8 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4L12 8Z" /></>,
];

// Row 1 node centers: 12%, 30%, 48%, 66%, 84%
// Row 2 node centers: 21%, 39%, 57%, 75%
const nodeLeftPercents = [
  "12%", // 1. Stories
  "30%", // 2. Discussions
  "48%", // 3. Decision-Making
  "66%", // 4. Demonstrations
  "84%", // 5. Role Plays
  "21%", // 6. Hands-On Activities
  "39%", // 7. Experiential Learning
  "57%", // 8. Collaborative Learning
  "75%", // 9. Feedback & Reflection
];

function handleScrollTo(e: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
  e.preventDefault();
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.pushState(null, "", `#${targetId}`);

    element.classList.add("methodology-target-active");
    window.setTimeout(() => {
      element.classList.remove("methodology-target-active");
    }, 2400);
  }
}

function MethodologyNode({ index }: { index: number }) {
  const accent = methodologyAccents[index];
  const targetId = `methodology-${index + 1}`;
  const label = methodologyMapLabels[index];
  const leftPos = nodeLeftPercents[index];

  const hasTopDot = index === 5 || index === 6 || index === 7;
  const hasLeftDot = index !== 0 && index !== 5;
  const hasRightDot = true;

  return (
    <li
      className="group relative z-[1] grid list-none grid-cols-[3.5rem_minmax(0,1fr)] items-start gap-x-3 sm:gap-x-4 xl:absolute xl:top-0 xl:-translate-x-1/2 xl:flex xl:flex-col xl:items-center xl:px-0 xl:text-center"
      style={{ left: leftPos }}
    >
      {/* Circle Icon - clickable button */}
      <a
        href={`#${targetId}`}
        onClick={(e) => handleScrollTo(e, targetId)}
        aria-label={`Scroll to ${label}`}
        title={`Click to scroll to: ${label}`}
        className="relative z-10 col-start-1 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-y-2 border-[#34495c] bg-transparent shadow-[0_7px_18px_rgba(16,43,80,0.17)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-[0_14px_24px_rgba(16,43,80,0.25)] xl:h-[6.5rem] xl:w-[6.5rem]"
      >
        {hasTopDot && (
          <span
            className="absolute -top-1.5 left-1/2 z-20 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white shadow-sm xl:block"
            style={{ backgroundColor: accent }}
          />
        )}
        {hasLeftDot && (
          <span
            className="absolute -left-1.5 top-1/2 z-20 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white shadow-sm xl:block"
            style={{ backgroundColor: accent }}
          />
        )}
        {hasRightDot && (
          <span
            className="absolute -right-1.5 top-1/2 z-20 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white shadow-sm xl:block"
            style={{ backgroundColor: accent }}
          />
        )}
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-[0_7px_15px_rgba(16,43,80,0.22)] xl:h-[5.1rem] xl:w-[5.1rem]"
          style={{
            backgroundImage: `linear-gradient(145deg, color-mix(in srgb, ${accent} 78%, white), color-mix(in srgb, ${accent} 55%, #102b50))`,
          }}
        >
          <svg
            aria-hidden="true"
            className="h-9 w-9 stroke-current sm:h-10 sm:w-10"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            {methodologyIcons[index]}
          </svg>
        </span>
      </a>

      {/* Pill Card - clickable button */}
      <a
        href={`#${targetId}`}
        onClick={(e) => handleScrollTo(e, targetId)}
        aria-label={`Scroll to ${label}`}
        title={`Click to scroll to: ${label}`}
        className="col-start-2 mt-0.5 inline-flex min-h-12 min-w-0 cursor-pointer items-center justify-center rounded-xl px-4 py-2.5 text-center text-xs font-extrabold leading-snug text-white shadow-[0_8px_18px_rgba(16,43,80,0.16)] transition-all duration-300 hover:scale-[1.04] hover:brightness-110 hover:shadow-[0_14px_24px_rgba(16,43,80,0.28)] active:scale-95 sm:text-sm xl:mt-4 xl:min-h-[3.25rem] xl:w-full xl:max-w-[10.75rem] xl:rounded-full xl:px-3 xl:text-[13px] 2xl:max-w-[11.25rem] 2xl:text-sm"
        style={{
          backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 80%, #102b50), color-mix(in srgb, ${accent} 55%, #102b50))`,
        }}
      >
        <span>{label}</span>
      </a>
    </li>
  );
}

export default function MethodologyInteractiveMap() {
  // SVG connector lines path coordinate calculations:
  // Row 1 node centers: X = 120, 300, 480, 660, 840 (Y = 52)
  // Row 2 node centers: X = 210, 390, 570, 750 (Y = 340, Circle top at Y = 288)
  // Drop 1 (between 1 & 2): drops at X = 210 into Circle 6 top (Y = 288)
  // Drop 2 (between 2 & 3): drops at X = 390 into Circle 7 top (Y = 288)
  // Drop 3 (between 3 & 4): drops at X = 570 into Circle 8 top (Y = 288)
  // Outer Loop: exits Circle 5 at (840, 52), loops around right at X = 975, enters Row 2 at (930, 340) and continues left to Circle 6 (210, 340)
  const connectorPathD =
    "M 120 52 H 930 C 970 52 975 70 975 100 V 292 C 975 322 970 340 930 340 H 210 " +
    "M 170 52 C 200 52 210 72 210 96 V 288 " +
    "M 350 52 C 380 52 390 72 390 96 V 288 " +
    "M 530 52 C 560 52 570 72 570 96 V 288";

  return (
    <section
      aria-label="Visual overview of the ProblemEx learning methodologies"
      className="relative left-1/2 my-2 w-[min(calc(100vw_-_2rem),110rem)] max-w-[110rem] -translate-x-1/2 py-4 sm:py-7 xl:py-4"
    >
      <div className="relative mx-auto w-full max-w-[1200px] xl:h-[480px]">
        {/* Desktop SVG Connectors */}
        <svg
          aria-hidden="true"
          className="learning-method-connector pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible xl:block"
          preserveAspectRatio="none"
          viewBox="0 0 1000 480"
        >
          <g fill="none" stroke="#d7e1e7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7">
            <path d={connectorPathD} />
          </g>
          <g fill="none" stroke="#26394d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" vectorEffect="non-scaling-stroke">
            <path d={connectorPathD} />
          </g>
        </svg>

        {/* Row 1: First 5 Methodologies */}
        <ol className="relative grid list-none grid-cols-1 gap-x-5 gap-y-8 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#ed1c24] before:via-[#159497] before:to-[#159447] sm:grid-cols-2 sm:before:hidden xl:absolute xl:inset-x-0 xl:top-0 xl:h-[192px] xl:before:hidden">
          {[0, 1, 2, 3, 4].map((index) => (
            <MethodologyNode index={index} key={index} />
          ))}
        </ol>

        {/* Row 2: Next 4 Methodologies */}
        <ol
          className="relative mx-auto mt-8 grid w-full list-none grid-cols-1 gap-x-5 gap-y-8 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#159497] before:via-[#ed1c24] before:to-[#147b4b] sm:grid-cols-2 sm:before:hidden xl:absolute xl:inset-x-0 xl:top-[288px] xl:mt-0 xl:h-[192px] xl:before:hidden"
          start={6}
        >
          {[5, 6, 7, 8].map((index) => (
            <MethodologyNode index={index} key={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
