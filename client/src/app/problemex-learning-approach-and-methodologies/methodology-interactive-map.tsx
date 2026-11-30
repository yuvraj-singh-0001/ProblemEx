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

// 1. Mobile & Tablet Only Roadmap Component (< xl)
export function MethodologyMobileMap({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-xl sm:max-w-2xl ${className}`}>
      <ol className="relative space-y-3.5 before:absolute before:bottom-6 before:left-[1.5rem] before:top-6 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#147b4b] before:via-[#159497] before:to-[#ed1c24] sm:space-y-4 sm:before:left-[1.75rem]">
        {methodologyMapLabels.map((label, index) => {
          const accent = methodologyAccents[index];
          const targetId = `methodology-${index + 1}`;

          return (
            <li
              key={index}
              className="group relative flex items-center gap-x-3 sm:gap-x-4"
            >
              {/* Circle Icon Button */}
              <a
                href={`#${targetId}`}
                onClick={(e) => handleScrollTo(e, targetId)}
                aria-label={`Scroll to ${label}`}
                title={`Tap to scroll to: ${label}`}
                className="relative z-10 flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#34495c] bg-white shadow-[0_4px_14px_rgba(16,43,80,0.18)] transition-all duration-300 active:scale-95 group-hover:scale-105 sm:h-14 sm:w-14"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-inner sm:h-10 sm:w-10"
                  style={{
                    backgroundImage: `linear-gradient(145deg, color-mix(in srgb, ${accent} 80%, white), color-mix(in srgb, ${accent} 60%, #102b50))`,
                  }}
                >
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5 stroke-current"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    {methodologyIcons[index]}
                  </svg>
                </span>
              </a>

              {/* Pill Card Button */}
              <a
                href={`#${targetId}`}
                onClick={(e) => handleScrollTo(e, targetId)}
                aria-label={`Scroll to ${label}`}
                title={`Tap to scroll to: ${label}`}
                className="group/card relative flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13px] font-extrabold leading-snug text-white shadow-[0_6px_16px_rgba(16,43,80,0.14)] transition-all duration-300 active:scale-[0.98] group-hover:scale-[1.01] group-hover:brightness-110 sm:min-h-[3.25rem] sm:rounded-2xl sm:px-4 sm:text-[15px]"
                style={{
                  backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 85%, #102b50), color-mix(in srgb, ${accent} 55%, #102b50))`,
                }}
              >
                <span className="min-w-0 break-words pr-2">{label}</span>
                <svg
                  className="h-4 w-4 shrink-0 text-white/70 transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9 5 7 7-7 7"
                  />
                </svg>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Desktop (xl+) node in the 2-row cycle diagram
function DesktopMethodologyNode({ index }: { index: number }) {
  const accent = methodologyAccents[index];
  const targetId = `methodology-${index + 1}`;
  const label = methodologyMapLabels[index];
  const leftPos = nodeLeftPercents[index];

  const hasTopDot = index === 5 || index === 6 || index === 7;
  const hasLeftDot = index !== 0 && index !== 5;
  const hasRightDot = true;

  return (
    <li
      className="group absolute top-0 -translate-x-1/2 flex flex-col items-center px-0 text-center"
      style={{ left: leftPos }}
    >
      {/* Circle Icon Button */}
      <a
        href={`#${targetId}`}
        onClick={(e) => handleScrollTo(e, targetId)}
        aria-label={`Scroll to ${label}`}
        title={`Click to scroll to: ${label}`}
        className="relative z-10 flex h-[6.5rem] w-[6.5rem] cursor-pointer items-center justify-center rounded-full border-y-2 border-[#34495c] bg-transparent shadow-[0_7px_18px_rgba(16,43,80,0.17)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-[0_14px_24px_rgba(16,43,80,0.25)]"
      >
        {hasTopDot && (
          <span
            className="absolute -top-1.5 left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: accent }}
          />
        )}
        {hasLeftDot && (
          <span
            className="absolute -left-1.5 top-1/2 z-20 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: accent }}
          />
        )}
        {hasRightDot && (
          <span
            className="absolute -right-1.5 top-1/2 z-20 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: accent }}
          />
        )}
        <span
          className="flex h-[5.1rem] w-[5.1rem] items-center justify-center rounded-full text-white shadow-[0_7px_15px_rgba(16,43,80,0.22)]"
          style={{
            backgroundImage: `linear-gradient(145deg, color-mix(in srgb, ${accent} 78%, white), color-mix(in srgb, ${accent} 55%, #102b50))`,
          }}
        >
          <svg
            aria-hidden="true"
            className="h-10 w-10 stroke-current"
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

      {/* Pill Card Button */}
      <a
        href={`#${targetId}`}
        onClick={(e) => handleScrollTo(e, targetId)}
        aria-label={`Scroll to ${label}`}
        title={`Click to scroll to: ${label}`}
        className="mt-4 inline-flex min-h-[3.25rem] w-full max-w-[10.75rem] cursor-pointer items-center justify-center rounded-full px-3 text-center text-[13px] font-extrabold leading-snug text-white shadow-[0_8px_18px_rgba(16,43,80,0.16)] transition-all duration-300 hover:scale-[1.04] hover:brightness-110 hover:shadow-[0_14px_24px_rgba(16,43,80,0.28)] active:scale-95 2xl:max-w-[11.25rem] 2xl:text-sm"
        style={{
          backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${accent} 80%, #102b50), color-mix(in srgb, ${accent} 55%, #102b50))`,
        }}
      >
        <span>{label}</span>
      </a>
    </li>
  );
}

// 2. Desktop (xl+) Only Component
export function MethodologyDesktopMap({ className = "" }: { className?: string }) {
  const connectorPathD =
    "M 120 52 H 930 C 970 52 975 70 975 100 V 292 C 975 322 970 340 930 340 H 210 " +
    "M 170 52 C 200 52 210 72 210 96 V 288 " +
    "M 350 52 C 380 52 390 72 390 96 V 288 " +
    "M 530 52 C 560 52 570 72 570 96 V 288";

  return (
    <section
      aria-label="Visual overview of the ProblemEx learning methodologies"
      className={`relative my-4 w-full py-4 sm:py-6 ${className}`}
    >
      <div className="relative mx-auto w-full max-w-[1200px] xl:h-[480px]">
        {/* Desktop SVG Connectors */}
        <svg
          aria-hidden="true"
          className="learning-method-connector pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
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
        <ol className="absolute inset-x-0 top-0 h-[192px] list-none">
          {[0, 1, 2, 3, 4].map((index) => (
            <DesktopMethodologyNode index={index} key={index} />
          ))}
        </ol>

        {/* Row 2: Next 4 Methodologies */}
        <ol className="absolute inset-x-0 top-[288px] h-[192px] list-none" start={6}>
          {[5, 6, 7, 8].map((index) => (
            <DesktopMethodologyNode index={index} key={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function MethodologyInteractiveMap() {
  return (
    <>
      <div className="xl:hidden">
        <MethodologyMobileMap />
      </div>
      <div className="hidden xl:block">
        <MethodologyDesktopMap />
      </div>
    </>
  );
}
