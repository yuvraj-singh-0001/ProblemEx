import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/navbar/navbar";
import ScrollReveal from "@/app/components/scroll-reveal/scroll-reveal";
import PillarSpeechInfographic, { type SubPillarItem } from "./pillar-speech-infographic";





const twelvePillarDescription =
  "Explore ProblemEx's 12-pillar framework for real-life situations, including its scope, limitations and student framework.";

const twelvePillarKeywords = [
  "ProblemEx 12-Pillar Framework",
  "12 pillars of ProblemEx",
  "Understanding the 12-Pillar Framework",
  "scope and limitations of the 12-Pillar Framework",
  "real-life situations framework",
  "ProblemEx pillars",
  "situational intelligence framework",
  "real-life challenges and dilemmas",
  "ProblemEx student framework",
  "Student Framework pillars",
  "Teacher Professional and Adult Framework",
  "12 pillars framework for adults",
  "30 student sub-pillars",
  "ProblemEx framework for teachers and professionals",
  "31 professional framework sub-pillars",
];

const studentPillars = [
  { title: "Pillar 1. Financial, Banking & Consumer Situations", subPillars: ["1.1 Financial & Banking Situations", "1.2 Consumer Rights & Marketplace Situations"] },
  { title: "Pillar 2. Legal & Rights-Related Situations", subPillars: ["2.1 Legal Rights, Law Enforcement & Statutory Obligations Situations", "2.2 Contracts, Notices, Disputes & Legal Procedure Situations"] },
  { title: "Pillar 3. Digital, Technology, AI & Online Conduct Situations", subPillars: ["3.1 Digital, Technology, Gadget & AI Usage Situations", "3.2 Cybersecurity, Digital Safety & Fraud Situations", "3.3 Digital Conduct, Social Media Behaviour & Online Etiquette Situations"] },
  { title: "Pillar 4. Health & Medical Emergency Situations", subPillars: ["4.1 Medical Emergencies, Illness & First Response Situations", "4.2 Healthcare Decisions, Prescriptions & Health Insurance Situations", "4.3 Nutrition, Alternative Medical Systems & Self-Medication Situations"] },
  { title: "Pillar 5. Personal Safety, Security & Emergency Situations", subPillars: ["5.1 Interpersonal Threats, Harassment & Personal Protection Situations", "5.2 Accidents, Man-Made Hazards & Natural Disaster Situations"] },
  { title: "Pillar 6. Cultural, Social & Interpersonal Situations", subPillars: ["6.1 Cultural & Religious Sensitivity Situations", "6.2 Social & Interpersonal Situations"] },
  { title: "Pillar 7. Mental Health, Personal Behaviour & Life-Management Situations", subPillars: ["7.1 Mental Health, Psychological Distress & Help-Seeking Situations", "7.2 Addictions, Behavioural and Emotional Regulation, Stigma & Crisis Coping Situations"] },
  { title: "Pillar 8. Government, Public Services & Institutional Situations", subPillars: ["8.1 Government, Public Service Systems & Grievance Redressal Situations", "8.2 Private Organisations, Institutional Processes & Escalation Situations"] },
  { title: "Pillar 9. Everyday Living & Mobility Situations", subPillars: ["9.1 Home, Property, Household & Everyday Living Situations", "9.2 Travel, Transport & Mobility Situations"] },
  { title: "Pillar 10. Personality Development, Self-Awareness & Self-Presentation Situations", subPillars: ["10.1 Self-Awareness, Self-Esteem, Personality Traits & Habit Formation Situations", "10.2 Communication, Public Speaking & Self-Presentation Situations", "10.3 Peer Influence, Self-Doubt, Inferiority Complex Situations"] },
  { title: "Pillar 11. Academics, Student-Life & Career Readiness Situations", subPillars: ["11.1 Academic Navigation, Skill Development, Academic-Extracurricular Balance & Career Readiness Situations", "11.2 Student-Life Challenges, Developmental Transitions & Value Conflict Situations"] },
  { title: "Pillar 12. Family Life & Dynamics Situations", subPillars: ["12.1 Family and Extended Family Relationships & Roles Situations", "12.2 Marriage, Partner & In-Law Situations", "12.3 Family Dynamics, Responsibilities, Decisions, Family Finance, Property & Succession Situations", "12.4 Family Conflict, Communication & Reconciliation Situations", "12.5 Family Transitions, Caregiving, Ageing, Illness & Bereavement Situations"] },
];

const professionalPillar = {
  title: "Pillar 11. Employment, Workplace & Professional Situations",
  subPillars: [
    {
      title: "11.1 Workplace Relationships, Interactions & Professional Conduct Situations",
    },
    {
      title: "11.2 Professional Performance, Career & Professional Transitions Situations",
    },
    {
      title: "11.3 Workplace Ethics, Value Conflicts & Professional Dilemmas Situations",
    },
  ],
};

const professionalFrameworkPillars = studentPillars.map((pillar, index) =>
  index === 10
    ? professionalPillar
    : { title: pillar.title, subPillars: pillar.subPillars.map((title) => ({ title })) },
);

type PillarFrameworkEntry = {
  title: string;
  subPillars: SubPillarItem[];
};

function PillarFrameworkGrid({ pillars }: { pillars: PillarFrameworkEntry[] }) {
  return (
    <div className="relative left-1/2 mt-14 grid w-[min(calc(100vw_-_1.5rem),114rem)] max-w-[114rem] -translate-x-1/2 grid-cols-1 items-start gap-x-6 gap-y-16 sm:mt-16 sm:w-[min(calc(100vw_-_2.5rem),114rem)] sm:gap-y-20 lg:grid-cols-2 xl:gap-x-10">
      {pillars.map((pillar, index) => (
        <ScrollReveal className="min-w-0" delay={(index % 2) * 55} key={pillar.title}>
          <PillarSpeechInfographic
            index={index}
            subPillars={pillar.subPillars}
            title={pillar.title}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}

const frameworkLimitations = [
  {
    title: "1. The Framework Is Not Exhaustive",
    paragraphs: [
      "The 12 pillars are not intended to represent an exhaustive list of every situation, problem, challenge or dilemma that an individual may encounter in real life. The real world is far too diverse and dynamic for any framework to capture every conceivable situation.",
      "ProblemEx is a foundational programme and these 12 pillars represent a carefully organised framework within the scope and objectives of the programme.",
    ],
  },
  {
    title: "2. The Pillars Are Not Mutually Exclusive",
    paragraphs: [
      "Real-life situations do not necessarily fall neatly into a single category. A particular situation may involve elements belonging to multiple pillars, and the knowledge, skills and abilities required to navigate it may overlap across several areas.",
      "The pillars are therefore broad organising categories, rather than rigid or mutually exclusive compartments.",
    ],
  },
  {
    title: "3. Why We Call Them Pillars",
    paragraphs: [
      <>We have deliberately chosen the term <em>Pillars</em> to describe these 12 broad groupings because they form the foundational building blocks of ProblemEx.</>,
      "Each pillar represents a fundamental area around which the framework, learning experiences and developmental objectives of ProblemEx are structured. Together, they provide the foundation upon which the broader ProblemEx programme is built.",
    ],
  },
];

const frameworkSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "The 12-Pillar Framework",
  description: twelvePillarDescription,
  inLanguage: "en",
  about: [
    "ProblemEx 12-Pillar Framework",
    "real-life situations, challenges and dilemmas",
    "situational knowledge",
  ],
  hasPart: [
    {
      "@type": "ItemList",
      name: "Student Framework: Nomenclature of 12 SKQ Pillars and 30 Sub-Pillars",
      numberOfItems: studentPillars.length,
      itemListElement: studentPillars.map((pillar, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pillar.title,
        description: pillar.subPillars.join("; "),
      })),
    },
    {
      "@type": "ItemList",
      name: "Teacher, Professional and Adult Framework: 12 SKQ Pillars and 31 Sub-Pillars",
      numberOfItems: professionalFrameworkPillars.length,
      itemListElement: professionalFrameworkPillars.map((pillar, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: pillar.title,
        description: pillar.subPillars
          .map((subPillar) => "detail" in subPillar ? `${subPillar.title} ${subPillar.detail}` : subPillar.title)
          .join("; "),
      })),
    },
  ],
  publisher: {
    "@type": "Organization",
    name: "ProblemEx by TTT",
  },
};

const sectionHeading =
  "text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl";

function SectionContent() {
  return (
    <div className="mx-auto mt-5 w-full max-w-7xl space-y-14 text-left sm:mt-8 sm:space-y-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(frameworkSchema) }}
      />

      <ScrollReveal>
        <section className="relative isolate py-8 sm:py-12 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-gradient-to-r before:from-[#eaf3ef] before:via-[#f3f7fa] before:to-[#eef5f7]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 top-0 -z-10 h-52 w-52 rounded-full bg-emerald-300/15 blur-3xl sm:h-72 sm:w-72" />
          <h2 className={sectionHeading}>Understanding the 12-Pillar Framework</h2>
          <div className="mt-6 space-y-5">
            <p className="text-pretty text-[17px] leading-7 text-slate-700 sm:text-[19px] sm:leading-8">
              Real-life situations, problems, challenges and dilemmas come in all shapes and forms. Each situation may demand a different combination of knowledge, skills, abilities, judgement and responses. The requirements of one situation may be entirely different from those of another.
            </p>
            <p className="text-pretty text-[17px] leading-7 text-slate-700 sm:text-[19px] sm:leading-8">
              For the ease of understanding, systematic learning and programme development, <strong className="font-extrabold text-[#147b4b]">The True Topper (TTT) has organised these diverse real-life situations into 12 broad groupings</strong>, which form the foundation of the ProblemEx framework. We term them as Pillars.
            </p>
            <p className="text-pretty text-[17px] leading-7 text-slate-700 sm:text-[19px] sm:leading-8">
              These 12 pillars represent broad areas of life within which individuals encounter different kinds of situations, challenges, problems and dilemmas, and develop the abilities required to navigate them effectively.
            </p>
          </div>

        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section>
          <h2 className={sectionHeading}>Understanding the Scope and Limitations of the Framework</h2>
          <div className="mt-7 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
            {frameworkLimitations.map((item, index) => (
              <ScrollReveal className="border-t-2 border-[#159447]/70 pt-5 sm:pt-6" delay={(index % 3) * 70} key={item.title}>
                <article>
                  <h3 className="text-balance text-xl font-extrabold leading-snug text-[#102b50] sm:text-2xl">
                    {item.title}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {item.paragraphs.map((paragraph) => (
                      <p className="text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8" key={typeof paragraph === "string" ? paragraph : "pillars-term"}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section>
          <h2 className={sectionHeading}>The ProblemEx Pillars and Sub-Pillars</h2>
          <div className="mx-auto mt-8 flex w-full max-w-2xl flex-col items-center rounded-2xl border border-[#d5e6df] bg-gradient-to-br from-white via-[#f5faf7] to-[#eaf4ef] px-5 py-6 text-center shadow-[0_12px_28px_rgba(16,43,80,0.08)] sm:mt-10 sm:rounded-3xl sm:px-8 sm:py-8">
            <span aria-hidden="true" className="mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r from-[#159497] to-[#159447]" />
            <h3 className="text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl">1. Student Framework</h3>
            <p className="mt-3 text-base font-semibold text-[#147b4b] sm:text-lg">
              Nomenclature of 12 SKQ Pillars and 30 Sub-Pillars
            </p>
          </div>

          <PillarFrameworkGrid
            pillars={studentPillars.map((pillar) => ({
              title: pillar.title,
              subPillars: pillar.subPillars.map((title) => ({ title })),
            }))}
          />

          <div className="mx-auto mt-20 w-full max-w-4xl px-4 text-center sm:mt-24">
            <h3 className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl">
              2. Teacher, Professional and Adult Framework
            </h3>
            <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#159497] to-[#159447]" />
            <p className="mt-4 text-base font-semibold text-[#147b4b] sm:text-lg">
              Nomenclature of 12 SKQ Pillars and 31 Sub-Pillars
            </p>
          </div>

          <PillarFrameworkGrid
            pillars={professionalFrameworkPillars.map((pillar) => ({
              title: pillar.title,
              subPillars: pillar.subPillars,
            }))}
          />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="relative isolate border-y border-[#dce8e8] py-8 sm:py-10 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-gradient-to-r before:from-[#fff6f3] before:via-[#f7f8f9] before:to-[#eef7f1]">
          <h2 className={sectionHeading}>A Framework, not a One-Size-Fits-All Programme</h2>
          <div className="mt-6 space-y-5 text-pretty text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
            <p>
              Every individual is unique. Their circumstances, experiences, challenges, strengths, weaknesses and requirements are different, and so are their learning and development needs. We therefore believe that a uniform programme cannot always deliver the best results for everyone. At ProblemEx, we endeavour to customise our programmes, giving appropriate emphasis and weightage to different pillars and sub-pillars, depending upon the individual&apos;s specific requirements, circumstances and objectives.
            </p>
            <p className="font-bold text-[#102b50]">
              The True Topper (TTT) believes in giving you what you need, not simply what we have. Because at ProblemEx, one size does not fit all.
            </p>
            <p>
              And that is what makes ProblemEx a personalised journey towards developing your Situational Knowledge.
            </p>
          </div>
        </section>
      </ScrollReveal>

    </div>
  );
}


export const metadata: Metadata = {
  title: "12-Pillar Framework",
  description: twelvePillarDescription,
  alternates: { canonical: "/12-pillar-framework" },
  openGraph: {
    siteName: "ProblemEx",
    title: "12-Pillar Framework | ProblemEx",
    description: twelvePillarDescription,
    type: "article",
    images: [{ url: "/problemEx.png", alt: "ProblemEx practical learning programme" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "12-Pillar Framework | ProblemEx",
    description: twelvePillarDescription,
    images: ["/problemEx.png"],
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl ? new URL("/", siteUrl).toString() : undefined },
    { "@type": "ListItem", position: 2, name: "ProblemEx 12-Pillar Framework", item: siteUrl ? new URL("/12-pillar-framework", siteUrl).toString() : undefined },
  ],
};

const sections = [
  { slug: "problem", title: "What Is the Problem?" },
  { slug: "consequences-of-the-problem", title: "The Consequences of the Problem" },
  { slug: "solution", title: "The Solution: ProblemEx" },
  { slug: "what-problemex-is-not", title: "What ProblemEx Is Not" },
  { slug: "core-philosophy-of-problemex", title: "The Core Philosophy of ProblemEx" },
  { slug: "12-pillar-framework", title: "The 12-Pillar Framework" },
  { slug: "problemex-learning-approach-and-methodologies", title: "The ProblemEx Learning Approach and Methodologies" },
  { slug: "outcomes-and-benefits", title: "The Outcomes and Benefits" },
  { slug: "how-problemex-is-different", title: "How ProblemEx Is Different" },
  { slug: "structure-and-delivery-of-problemex", title: "The Structure and Delivery of ProblemEx" },
  { slug: "advantages-of-problemex-for-schools", title: "The Advantages of ProblemEx for Schools" },
  { slug: "get-in-touch", title: "Get in Touch" },
];
const problemIndex = 5;
function pathFor(slug: string) { return slug === "problem" ? "/problem" : "/" + slug; }

export default function Page() {
  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-3">
      {siteUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <section className="relative mx-auto w-full max-w-7xl py-2 sm:py-4">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-2 pt-3 text-sm text-slate-500"><Link className="font-semibold text-[#147b4b] hover:underline" href="/">Home</Link><span className="mx-2">/</span><span aria-current="page">The 12-Pillar Framework</span></nav>
        <header className="px-2 py-7 text-center sm:py-10"><h1 className="mx-auto inline-block bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-balance text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">The 12-Pillar Framework</h1></header>
        {
          <SectionContent />
        }
        
      </section>
    </main>
  );
}
