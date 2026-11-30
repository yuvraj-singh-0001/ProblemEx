import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/navbar/navbar";
import ScrollReveal from "@/app/components/scroll-reveal/scroll-reveal";

export const metadata: Metadata = {
  title: "The Structure and Delivery of ProblemEx | ProblemEx",
  description:
    "Explore the structure, levels, learning formats, delivery modes, duration and fees of the ProblemEx programme by The True Topper.",
  alternates: { canonical: "/structure-and-delivery-of-problemex" },
  openGraph: {
    siteName: "ProblemEx",
    title: "The Structure and Delivery of ProblemEx | ProblemEx",
    description:
      "Explore the structure, levels, learning formats, delivery modes, duration and fees of the ProblemEx programme by The True Topper.",
    type: "article",
    images: [{ url: "/problemEx.png", alt: "ProblemEx Structure and Delivery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Structure and Delivery of ProblemEx | ProblemEx",
    description:
      "Explore the structure, levels, learning formats, delivery modes, duration and fees of the ProblemEx programme by The True Topper.",
    images: ["/problemEx.png"],
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl ? new URL("/", siteUrl).toString() : undefined },
    {
      "@type": "ListItem",
      position: 2,
      name: "The Structure and Delivery of ProblemEx",
      item: siteUrl ? new URL("/structure-and-delivery-of-problemex", siteUrl).toString() : undefined,
    },
  ],
};

const programmeLevels = [
  {
    id: "lvl-1",
    level: "Level 1",
    line1: "Students of",
    line2: "Classes 3 and 4",
    target: "Students of Classes 3 and 4",
    color: "#eab308", // Golden yellow
  },
  {
    id: "lvl-2",
    level: "Level 2",
    line1: "Students of",
    line2: "Classes 5 and 6",
    target: "Students of Classes 5 and 6",
    color: "#84cc16", // Lime green
  },
  {
    id: "lvl-3",
    level: "Level 3",
    line1: "Students of",
    line2: "Classes 7 and 8",
    target: "Students of Classes 7 and 8",
    color: "#06b6d4", // Cyan/Teal
  },
  {
    id: "lvl-4",
    level: "Level 4",
    line1: "Students of",
    line2: "Classes 9 and 10",
    target: "Students of Classes 9 and 10",
    color: "#0284c7", // Sky blue
  },
  {
    id: "lvl-5",
    level: "Level 5",
    line1: "Students of",
    line2: "Classes 11 and 12",
    target: "Students of Classes 11 and 12",
    color: "#f97316", // Orange
  },
  {
    id: "lvl-6",
    level: "Level 6",
    line1: "College-going",
    line2: "students",
    target: "College-going students",
    color: "#8b5cf6", // Purple/violet
  },
  {
    id: "lvl-7",
    level: "Level 7",
    target:
      "Graduates and individuals pursuing postgraduate studies, higher education, competitive examinations, professional entrance examinations and other similar pursuits, including Civil Services examinations.",
    color: "#1d4ed8", // Deep blue
  },
];

export default function Page() {
  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-16 pt-2 sm:px-6 sm:pb-24 sm:pt-3">
      {siteUrl && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]"
      />
      <Navbar />

      <article className="relative mx-auto w-full max-w-7xl py-4 sm:py-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-2 pt-2 text-sm text-slate-500">
          <Link className="font-semibold text-[#147b4b] transition hover:text-[#102b50] hover:underline" href="/">
            Home
          </Link>
          <span className="mx-2 text-slate-400">/</span>
          <span aria-current="page" className="font-medium text-slate-700">
            The Structure and Delivery of ProblemEx
          </span>
        </nav>

        {/* Hero Section Header */}
        <header className="mx-auto mt-6 max-w-5xl text-center sm:mt-10">
          <h1 className="bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text pb-2 text-balance text-3xl font-extrabold tracking-tight text-transparent sm:pb-3 sm:text-5xl lg:text-[3.25rem]">
            The Structure and Delivery of ProblemEx
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-3 block h-1.5 w-20 rounded-full bg-gradient-to-r from-[#ed1c24] via-[#f97316] to-[#159447] sm:mt-4"
          />
        </header>

        <div className="mx-auto mt-10 max-w-7xl space-y-12 sm:mt-16 sm:space-y-16">
          {/* ========================================================
              SECTION A: Programme Levels
             ======================================================== */}
          <ScrollReveal>
            <section aria-labelledby="section-a-heading" className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <div>
                <h2
                  id="section-a-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl"
                >
                  Programme Levels
                </h2>
              </div>

              <p className="mt-6 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                Keeping in mind the age groups, developmental needs, maturity and learning requirements of students, we
                have divided the ProblemEx programme into different levels, so that the learning experience, situations,
                activities and content are appropriately suited to the participants.
              </p>

              <div className="mt-8">
                <p className="text-base font-extrabold text-[#147b4b] sm:text-lg">
                  The programme is currently structured into the following seven levels:
                </p>

                {/*
                  =====================================================================
                  DIAMOND LEVEL CARDS (Extra Large, High-Fidelity)
                  - PC / Laptop: 4 columns across width, large cards (up to 365px each)
                  - Level 7: Spans 2 columns on PC, huge card (up to 560px) with ample text room
                  - Mobile: 1 card per row, large and prominent (~2 fit screen length)
                  - Diamond fills 90%+ of the card box (325px diagonal in 360px box)
                  - Arrow: Compact U-wrap around bottom vertex only
                  - Accent diamond: Sits right on top vertex
                  - Text: 2 clean lines for Levels 1-6, well-padded box for Level 7 (zero overflow)
                  =====================================================================
                */}
                <ol className="mt-10 mb-8 grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6 xl:gap-8 sm:mb-16">
                  {programmeLevels.map((lvl, index) => {
                    const isLevel7 = index === 6;
                    return (
                      <li
                        key={lvl.id}
                        className={`group relative mx-auto aspect-square transition-all duration-300 hover:-translate-y-2 ${
                          isLevel7
                            ? "w-full max-w-[345px] min-[390px]:max-w-[365px] min-[430px]:max-w-[390px] sm:max-w-[420px] lg:max-w-[475px] xl:max-w-[520px] sm:col-span-2"
                            : "w-full max-w-[325px] min-[390px]:max-w-[345px] min-[430px]:max-w-[370px] sm:max-w-[290px] lg:max-w-[285px] xl:max-w-[310px]"
                        }`}
                      >
                        {/* ── High-Fidelity Vector Card (100% Proportional, Zero Overflow on All Screens) ── */}
                        <svg
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full overflow-visible"
                          fill="none"
                          viewBox="0 0 340 340"
                        >
                          <defs>
                            <filter id={`sh-${lvl.id}`} height="170%" width="170%" x="-25%" y="-25%">
                              <feDropShadow dx="0" dy="16" floodColor="#0f172a" floodOpacity="0.14" stdDeviation="15" />
                              <feDropShadow dx="0" dy="4"  floodColor="#0f172a" floodOpacity="0.06" stdDeviation="5"  />
                            </filter>
                          </defs>

                          {/* Dotted V-chevron above the diamond */}
                          <path
                            d="M 56 120 L 170 6 L 284 120"
                            stroke="#64748b"
                            strokeDasharray="2 15"
                            strokeLinecap="round"
                            strokeWidth="2.8"
                          />

                          {/* White diamond card (212×212 rotated 45° fills 300px of the 340px box) */}
                          <rect
                            fill="#ffffff"
                            filter={`url(#sh-${lvl.id})`}
                            height="212"
                            rx="26"
                            ry="26"
                            transform="rotate(45 170 170)"
                            width="212"
                            x="64"
                            y="64"
                          />

                          {/* Top Accent Diamond — 100% inside white card surface near top apex */}
                          <rect
                            fill={lvl.color}
                            height="22"
                            rx="4"
                            ry="4"
                            transform="rotate(45 170 58)"
                            width="22"
                            x="159"
                            y="47"
                          />

                          {/* Curved arrow: starts below left corner, wraps bottom vertex, and points up-right below right corner */}
                          <path
                            d="M 42 217 L 138 313 A 45 45 0 0 0 202 313 L 275 240"
                            stroke={lvl.color}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="5.5"
                          />

                          {/* Arrowhead at -45° pointing up-right */}
                          <polygon
                            fill={lvl.color}
                            points="0,-6.5 13,0 0,6.5"
                            transform="translate(276, 239) rotate(-45)"
                          />

                          {/* Card Text: Scaled 100% proportionally in SVG vector space */}
                          {isLevel7 ? (
                            <g textAnchor="middle">
                              <text
                                fill="#0f172a"
                                fontSize="24.5"
                                fontWeight="800"
                                letterSpacing="-0.02em"
                                style={{ fontFamily: "inherit" }}
                                x="170"
                                y="112"
                              >
                                {lvl.level}
                              </text>
                              <text
                                fill="#334155"
                                fontSize="11.4"
                                fontWeight="600"
                                letterSpacing="-0.01em"
                                style={{ fontFamily: "inherit" }}
                                x="170"
                                y="136"
                              >
                                <tspan dy="0" x="170">Graduates and individuals pursuing</tspan>
                                <tspan dy="15.8" x="170">postgraduate studies, higher education,</tspan>
                                <tspan dy="15.8" x="170">competitive examinations, professional</tspan>
                                <tspan dy="15.8" x="170">entrance examinations and other</tspan>
                                <tspan dy="15.8" x="170">similar pursuits, including Civil</tspan>
                                <tspan dy="15.8" x="170">Services examinations.</tspan>
                              </text>
                            </g>
                          ) : (
                            <g textAnchor="middle">
                              <text
                                fill="#0f172a"
                                fontSize="24.5"
                                fontWeight="800"
                                letterSpacing="-0.02em"
                                style={{ fontFamily: "inherit" }}
                                x="170"
                                y="128"
                              >
                                {lvl.level}
                              </text>
                              <text
                                fill="#334155"
                                fontSize="16"
                                fontWeight="700"
                                letterSpacing="-0.01em"
                                style={{ fontFamily: "inherit" }}
                                x="170"
                                y="168"
                              >
                                <tspan dy="0" x="170">{lvl.line1}</tspan>
                                <tspan dy="23" x="170">{lvl.line2}</tspan>
                              </text>
                            </g>
                          )}
                        </svg>

                        {/* Accessible description for screen readers */}
                        <span className="sr-only">
                          {lvl.level}: {lvl.target}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="mt-6 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                Each level is designed keeping in mind the broad age group, maturity, experiences and practical situations
                relevant to its participants. While the core philosophy and framework of ProblemEx remain the same, the
                learning content, situations, activities and emphasis may vary across levels.
              </p>
            </section>
          </ScrollReveal>

          {/* ========================================================
              SECTION B: Learning Formats
             ======================================================== */}
          <ScrollReveal>
            <section aria-labelledby="section-b-heading" className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <div>
                <h2
                  id="section-b-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl"
                >
                  Learning Formats: One-on-One and Batch-Based Programmes
                </h2>
              </div>

              <p className="mt-6 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                ProblemEx is offered through two distinct learning formats, allowing participants to choose the format that
                best suits their individual learning requirements, preferences and circumstances.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
                {/* Format 1: One-on-One Programme */}
                <div className="border-l-2 border-[#159447]/60 pl-5 sm:pl-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#147b4b] text-white">
                        <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-extrabold text-[#102b50]">1. One-on-One Programme</h3>
                    </div>
                    <p className="mt-4 text-pretty text-[16px] leading-8 text-slate-700 sm:text-[17px]">
                      The one-on-one format provides an individualised learning experience in which the participant engages
                      directly with the programme facilitator. This format allows for greater individual attention,
                      interaction, discussion and engagement with situations and challenges relevant to the
                      participant&apos;s learning needs and circumstances.
                    </p>
                  </div>
                </div>

                {/* Format 2: Batch-Based Programme */}
                <div className="border-l-2 border-[#0284c7]/60 pl-5 sm:pl-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0284c7] text-white">
                        <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-extrabold text-[#102b50]">2. Batch-Based Programme</h3>
                    </div>
                    <p className="mt-4 text-pretty text-[16px] leading-8 text-slate-700 sm:text-[17px]">
                      The batch-based format brings together a group of participants for a structured learning
                      experience. It facilitates discussions, exchange of perspectives, group activities, collaborative
                      exercises, participation in shared situations and learning from the experiences and responses of
                      other participants.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 border-l-4 border-[#159447] pl-5 text-base font-extrabold leading-7 text-[#147b4b] sm:pl-6 sm:text-lg sm:leading-8">
                  Both formats are designed to deliver the core philosophy, framework and learning objectives of
                  ProblemEx.
              </p>
            </section>
          </ScrollReveal>

          {/* ========================================================
              SECTION C: Modes of Delivery
             ======================================================== */}
          <ScrollReveal>
            <section aria-labelledby="section-c-heading" className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <div>
                <h2
                  id="section-c-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl"
                >
                  Modes of Delivery: Online and Physical Modes
                </h2>
              </div>

              <p className="mt-6 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                Both the one-on-one and batch-based ProblemEx programmes may be delivered through online or physical modes,
                depending upon the programme format and delivery arrangements.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
                {/* Mode 1: Online Programme */}
                <div className="border-l-2 border-[#0d9488]/60 pl-5 sm:pl-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0d9488] text-white">
                      <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#102b50]">1. Online Programme</h3>
                  </div>
                  <div className="mt-4 space-y-4 text-pretty text-[16px] leading-8 text-slate-700 sm:text-[17px]">
                    <p>
                      The online programme is a comprehensive learning experience in its own right. Through interactive
                      sessions, discussions, practical exercises, real-life situations, activities, case studies and
                      other learning methodologies, participants can develop and strengthen their Situational Intelligence
                      from the convenience of their homes.
                    </p>
                    <p>
                      The online format is designed to effectively deliver the core ProblemEx programme and its fundamental
                      learning objectives, making it an accessible and convenient option for participants irrespective of
                      their geographical location.
                    </p>
                  </div>
                </div>

                {/* Mode 2: Physical Programme */}
                <div className="border-l-2 border-[#d97706]/60 pl-5 sm:pl-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d97706] text-white">
                      <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#102b50]">2. Physical Programme</h3>
                  </div>
                  <div className="mt-4 space-y-4 text-pretty text-[16px] leading-8 text-slate-700 sm:text-[17px]">
                    <p>
                      The physical mode offers the same core learning philosophy and objectives, while providing
                      additional opportunities for face-to-face interaction, hands-on activities, group exercises,
                      collaborative challenges, simulations and other experiential learning activities that may be
                      particularly effective in a physical setting.
                    </p>
                    <p>
                      The physical format may therefore offer an enhanced learning experience through activities,
                      interactions and experiences that can be facilitated more effectively in person.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* ========================================================
              SECTION D: Programme Duration
             ======================================================== */}
          <ScrollReveal>
            <section aria-labelledby="section-d-heading" className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <div>
                <h2
                  id="section-d-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl"
                >
                  Programme Duration
                </h2>
              </div>

              <p className="mt-6 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                The online ProblemEx programme is designed to be completed over approximately 2.5 months, through a
                structured sequence of 10 sessions.
              </p>

              <ul className="mt-6 grid gap-x-8 divide-y divide-[#dce6ed] border-y border-[#dce6ed] text-base font-semibold text-[#102b50] sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:text-[17px]">
                <li className="py-4 sm:py-5">Total Sessions: 10</li>
                <li className="py-4 sm:px-6 sm:py-5">Frequency: 1 session per week</li>
                <li className="py-4 sm:px-6 sm:py-5">Programme Duration: Approximately 2.5 months</li>
              </ul>

              <div className="mt-6 space-y-4 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                <p>
                  The sessions are structured to progressively expose participants to different areas of Situational
                  Intelligence and equip them with practical abilities to navigate real-life situations.
                </p>
                <p>
                  The detailed session-wise programme structure, content, framework and coverage of the various Situational
                  Intelligence Pillars will be shared with participants upon enrolment.
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* ========================================================
              SECTION E: Programme Fees
             ======================================================== */}
          <ScrollReveal>
            <section aria-labelledby="section-e-heading" className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <div>
                <h2
                  id="section-e-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl"
                >
                  Programme Fees
                </h2>
              </div>

              <div className="mt-6 space-y-4 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                <p>
                  The programme fee will vary depending upon the learning format and mode of delivery selected by the
                  participant, as well as the programme&apos;s overall structure and delivery requirements.
                </p>
                <p>
                  For details regarding applicable fees, available formats and enrolment, please contact The True Topper.
                </p>
                <p className="font-semibold text-slate-600">
                  Applicable taxes, including GST, shall be charged extra.
                </p>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </article>
    </main>
  );
}
