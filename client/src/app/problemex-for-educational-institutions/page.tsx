import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/navbar/navbar";
import ScrollReveal from "@/app/components/scroll-reveal/scroll-reveal";

const introduction = [
  "The True Topper (TTT) believes that the nurturing of Situational Intelligence should not remain confined to the development of individual students. It should progressively become an integral part of the educational ecosystem in which those students learn, grow and evolve.",
  "Through ProblemEx, TTT seeks to introduce practical, situation-oriented education into educational institutions, enabling students to engage with real-life situations, dilemmas, challenges, opportunities and circumstances through a structured learning experience.",
  "ProblemEx is therefore not only designed for individuals. It is also designed for educational institutions that recognise the need to broaden the scope of education and take meaningful steps towards preparing their students for life beyond the classroom.",
];

const institutionRecognition = [
  "To recognise and encourage educational institutions that take this initiative, The True Topper (TTT) will certify every institution that successfully completes the ProblemEx programme as an Institution Nurturing Situational Intelligence (INSI).",
  "An INSI represents an institution that has successfully participated in and implemented the prescribed ProblemEx programme, in accordance with the applicable programme requirements, with the objective of nurturing Situational Intelligence among its students.",
  "INSI recognition is intended to distinguish institutions that have taken a structured initiative towards integrating practical education relating to Situational Intelligence into the educational experience of their students.",
  "The recognition is not merely a symbol of participation in an educational programme. It represents an institutional initiative towards acknowledging the importance of preparing students to deal with the situations they will encounter in their personal, social, academic and future professional lives.",
];

const educationTomorrow = [
  "The True Topper (TTT) envisions INSI as an initiative that encourages educational institutions to progressively embrace a broader, more practical and more holistic approach to education.",
  "The objective is to encourage schools and other educational institutions to recognise that preparing students for life requires more than academic instruction. It requires opportunities to understand situations, think critically, exercise judgement, make responsible choices, navigate challenges and develop the capabilities necessary to deal with the realities of the world around them.",
  "Through the INSI initiative within the ProblemEx programme, TTT seeks to work with educational institutions that are willing to take this step towards a more meaningful and comprehensive educational experience.",
];

const certificationDetails = [
  "Certification is earned by completion, never by purchase. The True Topper (TTT) certifies a school only when ProblemEx has been delivered to its students in full, under published completion criteria.",
  "For a parent, the name INSI will mean one thing: this school did not merely talk about preparing my child for life. It did the work.",
  "INSI is a private certification issued by The True Topper (TTT). It confirms completion of the ProblemEx programme at the institution. It is not a government or statutory recognition, and it does not certify student outcomes.",
];

const schoolReasons = [
  {
    title: "A Badge of Real-World Credibility",
    text: "Parents today are looking past routine brochures and asking a deeper question: Will my child know how to handle real life? Being certified by The True Topper (TTT) as an Institution Nurturing Situational Intelligence (INSI) gives a school an unmistakable, high-trust identity that sets it apart in a crowded educational landscape.",
  },
  {
    title: "Bridging the Classroom-to-Life Divide",
    text: "While conventional syllabi build academic foundations, ProblemEx equips institutions with a structured pathway to build Situational Intelligence across 12 life pillars helping students move from passive textbook recall to decisive, ethical, and practical action.",
  },
  {
    title: "Institutional Vision Meets Structured Execution",
    text: "Certification as an INSI by The True Topper (TTT) signals that the institution's leadership is proactive, modern, and deeply invested in holistic student development, turning a school's commitment to practical life education into a visible, celebrated institutional standard.",
  },
  {
    title: "A Lasting Legacy for Every Cohort",
    text: "Every batch that walks out of an institution certified as an INSI carries more than academic credentials; they carry the strength of SIQ and the confidence to exit real-life problems with clarity and composure.",
  },
];

export const metadata: Metadata = {
  title: "ProblemEx for Educational Institutions | ProblemEx",
  description:
    "ProblemEx brings practical, situation-oriented education to schools, nurturing Situational Intelligence through structured learning and the INSI initiative.",
  alternates: { canonical: "/problemex-for-educational-institutions" },
  openGraph: {
    siteName: "ProblemEx",
    title: "ProblemEx for Educational Institutions | ProblemEx",
    description:
      "ProblemEx brings practical, situation-oriented education to schools, nurturing Situational Intelligence through structured learning and the INSI initiative.",
    type: "article",
    images: [{ url: "/problemEx.png", alt: "ProblemEx for educational institutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProblemEx for Educational Institutions | ProblemEx",
    description:
      "ProblemEx brings practical, situation-oriented education to schools, nurturing Situational Intelligence through structured learning and the INSI initiative.",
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
      name: "ProblemEx for Educational Institutions",
      item: siteUrl ? new URL("/problemex-for-educational-institutions", siteUrl).toString() : undefined,
    },
  ],
};

const sectionHeading =
  "text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl";
const paragraphClass =
  "text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9";
const highlightClass =
  "border-l-4 border-[#159447] bg-gradient-to-r from-emerald-50 via-white to-[#fff8e8] px-5 py-4 text-pretty text-base font-extrabold leading-8 text-[#102b50] sm:px-7 sm:py-5 sm:text-lg sm:leading-9";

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
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-2 pt-2 text-sm text-slate-500">
          <Link className="font-semibold text-[#147b4b] transition hover:text-[#102b50] hover:underline" href="/">
            Home
          </Link>
          <span className="mx-2 text-slate-400">/</span>
          <span aria-current="page" className="font-medium text-slate-700">
            ProblemEx for Educational Institutions
          </span>
        </nav>

        <header className="mx-auto mt-6 max-w-5xl text-center sm:mt-10">
          <h1 className="bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-balance text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem]">
            ProblemEx for Educational Institutions
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1.5 w-20 rounded-full bg-gradient-to-r from-[#ed1c24] via-[#f97316] to-[#159447]"
          />
          <p className="mt-5 text-balance text-xl font-bold text-[#147b4b] sm:text-2xl">
            An Institution That Prepares Students for Life
          </p>
        </header>

        <div className="mx-auto mt-10 max-w-6xl space-y-10 sm:mt-14 sm:space-y-14">
          <ScrollReveal>
            <section className="space-y-5">
              <p className={highlightClass}>
                Most of the schools say that they prepare students for life. Very few are actually doing it. Fewer still can demonstrate it.
              </p>
              {introduction.map((paragraph) => (
                <p className={paragraphClass} key={paragraph}>{paragraph}</p>
              ))}
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <h2 className={sectionHeading}>Institution Nurturing Situational Intelligence (INSI)</h2>
              <div className="mt-6 space-y-5">
                {institutionRecognition.map((paragraph, index) => (
                  <p className={index === 0 ? "text-pretty text-base font-bold leading-8 text-[#147b4b] sm:text-lg sm:leading-9" : paragraphClass} key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <h2 className={sectionHeading}>A Step Towards the Education of Tomorrow</h2>
              <div className="mt-6 space-y-5">
                {educationTomorrow.map((paragraph) => (
                  <p className={paragraphClass} key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 border-l-4 border-[#d99b16] pl-5 text-pretty text-lg font-extrabold leading-8 text-[#102b50] sm:pl-7 sm:text-xl">
                Because the ultimate purpose of education is not merely to teach a child what to know, but also to prepare the child for what life will demand.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <h2 className={sectionHeading}>A Symbol of Credibility Which Can Only Be Earned, Not Purchased</h2>
              <div className="mt-6 space-y-5">
                {certificationDetails.map((paragraph, index) => (
                  <p className={index === 0 ? "text-pretty text-base font-bold leading-8 text-[#147b4b] sm:text-lg sm:leading-9" : paragraphClass} key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
              <h2 className={sectionHeading}>Why Schools Choose to Become an INSI with The True Topper (TTT)</h2>
              <ul className="mt-6 space-y-7">
                {schoolReasons.map((reason) => (
                  <li className="border-l-2 border-[#159447]/50 pl-5 sm:pl-7" key={reason.title}>
                    <h3 className="text-balance text-lg font-extrabold leading-snug text-[#147b4b] sm:text-xl">
                      {reason.title}:
                    </h3>
                    <p className="mt-2 text-pretty text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                      {reason.text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </ScrollReveal>
        </div>
      </article>
    </main>
  );
}
