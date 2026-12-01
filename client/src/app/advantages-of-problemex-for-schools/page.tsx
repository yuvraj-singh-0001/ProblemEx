import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/navbar/navbar";
import ScrollReveal from "@/app/components/scroll-reveal/scroll-reveal";

export const metadata: Metadata = {
  title: "The Advantages of ProblemEx for Schools | ProblemEx",
  description:
    "Explore how ProblemEx helps schools nurture Situational Intelligence, earn INSI certification, strengthen parent engagement and prepare students for real-life situations.",
  alternates: { canonical: "/advantages-of-problemex-for-schools" },
  openGraph: {
    siteName: "ProblemEx",
    title: "The Advantages of ProblemEx for Schools | ProblemEx",
    description:
      "Explore how ProblemEx helps schools nurture Situational Intelligence, earn INSI certification, strengthen parent engagement and prepare students for real-life situations.",
    type: "article",
    images: [{ url: "/problemEx.png", alt: "The Advantages of ProblemEx for Schools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Advantages of ProblemEx for Schools | ProblemEx",
    description:
      "Explore how ProblemEx helps schools nurture Situational Intelligence, earn INSI certification, strengthen parent engagement and prepare students for real-life situations.",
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
      name: "The Advantages of ProblemEx for Schools",
      item: siteUrl ? new URL("/advantages-of-problemex-for-schools", siteUrl).toString() : undefined,
    },
  ],
};

type SchoolBenefit = { title: string; paragraphs: string[]; note?: string };

const schoolBenefits: SchoolBenefit[] = [
  {
    "title": "Stand Out Among Schools in Your League",
    "paragraphs": [
      "In today's competitive educational landscape, every school aspires to distinguish itself, build a strong reputation and establish a position of its own. While academic performance, infrastructure, facilities and extracurricular activities remain important factors, schools are increasingly looking for meaningful ways to distinguish the overall educational experience they offer.",
      "ProblemEx presents an opportunity for your school to stand out not merely as another institution imparting academic knowledge, but as a school that places a deliberate, structured and meaningful emphasis on helping students learn how to apply knowledge and handle real-life situations.",
      "By introducing practical education centred around Situational Intelligence, your school can distinguish its educational offering through an initiative that addresses an important yet often overlooked dimension of student development.",
      "Imagine being among the schools in your league that are making a conscious, organised and sustained effort to bridge the gap between classroom learning and the practical realities of life.",
      "ProblemEx, through its INSI certification from The True Topper (TTT), gives your school an opportunity to stand out among its peers, distinguish its educational offering and establish a position of its own."
    ]
  },
  {
    "title": "Become an INSI: Earn Certification from The True Topper (TTT)",
    "paragraphs": [
      "Every school says it prepares children for life. An INSI can show it.",
      "The True Topper (TTT) certifies schools that complete ProblemEx as an Institution Nurturing Situational Intelligence (INSI). The certification recognises schools that make a conscious commitment to developing their students beyond conventional academic learning, with a structured emphasis on Situational Intelligence and the practical abilities required to navigate real-life situations.",
      "Certification is earned by completion, never by purchase. A school that completes ProblemEx in accordance with the published completion criteria is certified by The True Topper (TTT) as an INSI.",
      "An INSI school may communicate this recognition through its institutional profile, website, promotional material, events and other relevant platforms, subject to the applicable certification guidelines, with the line: \"Certified as an Institution Nurturing Situational Intelligence (INSI).\"",
      "Be recognised not merely for what your students learn, but for the effort your school makes to prepare them for life."
    ],
    "note": "INSI is a private certification issued by The True Topper (TTT). It confirms completion of the ProblemEx programme at the institution. It is not a government or statutory recognition."
  },
  {
    "title": "Strengthen Your School's Brand, Reputation and Positioning",
    "paragraphs": [
      "A school's reputation is built not merely on what it teaches, but also on what it stands for, the experiences it offers and the kind of individuals it strives to develop.",
      "By integrating ProblemEx into your school's broader educational offering, you can position your institution as one that goes beyond conventional academic learning and actively endeavours to equip students with practical abilities required to navigate real-life situations.",
      "Nurturing Situational Intelligence can become a distinctive element of your school's educational philosophy, institutional identity, brand narrative and positioning. It provides a meaningful initiative that your school can showcase to prospective parents, students, stakeholders and the wider community.",
      "ProblemEx can help strengthen your school's brand as an institution that prepares students not just for examinations, but also for life."
    ]
  },
  {
    "title": "Give Parents Evidence, Not Just Assurance",
    "paragraphs": [
      "Most schools tell parents that they prepare children for life. Very few can place something in a parent's hands that shows it.",
      "Every student who completes ProblemEx receives an Entry SIQ and an Exit SIQ, with a pillar-wise breakdown, in a documented report for the parent or guardian. It shows where the student began, where the student stands at the end of the programme and how the student's Situational Intelligence is distributed across the pillars.",
      "For your school, this changes the conversation with parents, from a promise to a record. Parents get a clear view of their child's progress through the programme, and your school gets a tangible, meaningful reason for parents to engage with what it is doing.",
      "SIQ is a progress measure for each student alone. It is not an IQ, it is not compared with other students, and it does not label a child."
    ]
  },
  {
    "title": "Create a Distinctive Advantage in Admissions and Parent Engagement",
    "paragraphs": [
      "Parents today increasingly aspire to see their children grow into confident, independent, responsible, capable and well-rounded individuals who can handle the challenges and complexities of life.",
      "ProblemEx enables schools to communicate a meaningful response to these aspirations through a structured programme aimed at nurturing Situational Intelligence and developing practical capabilities that students may need throughout their lives.",
      "This initiative can become an additional differentiator in your school's admissions campaigns, presentations, parent interactions, open houses, promotional material and outreach activities. It allows your school to articulate a more comprehensive educational proposition and communicate an aspect of student development that parents may find particularly meaningful.",
      "While admissions depend on multiple factors, a distinctive educational initiative can strengthen a school's appeal, enrich its admissions narrative and provide prospective parents with another compelling reason to consider the institution.",
      "Give parents another compelling reason to choose your school."
    ]
  },
  {
    "title": "Adopt a Ready, Structured Framework: Nothing to Build, Nothing to Improvise",
    "paragraphs": [
      "Preparing students for real life is easy to promise and hard to do well. Done in an ad hoc way, it becomes a scattering of talks and activities with no structure, no continuity and no way to see what it has achieved.",
      "The True Topper (TTT) has already done that work. ProblemEx brings a complete framework: twelve pillars and their sub-pillars, a defined programme, and an assessment through the Entry and Exit SIQ. Your school does not need to assemble lessons, design its own assessment or build the concept from scratch. It adopts a framework that is ready, and a certification that follows from completing it."
    ]
  },
  {
    "title": "Create a More Positive, Engaging and Empowering School Environment",
    "paragraphs": [
      "Perhaps one of the most meaningful benefits of ProblemEx may not always be visible in brochures, rankings or admissions figures. It may be reflected in the overall environment of the school.",
      "When students are encouraged to think independently, communicate openly, discuss situations, explore solutions, handle disagreements, understand perspectives, collaborate and take responsibility, these experiences can contribute to a more constructive and participatory learning environment.",
      "A programme that encourages students to engage with practical situations, develop greater awareness, exercise judgement and learn to navigate challenges can potentially contribute to more confident students, healthier interactions, better understanding and a more positive atmosphere within the school.",
      "ProblemEx is not intended to transform a school's environment overnight. However, we believe that a sustained emphasis on developing practical abilities, awareness, responsibility and the capacity to navigate real-life situations can contribute meaningfully to the overall school culture.",
      "Because a school that prepares students to handle life can also help create a better environment in which they learn, grow and thrive."
    ]
  },
  {
    "title": "Be Part of a More Forward-Looking Approach to Education",
    "paragraphs": [
      "The educational needs of tomorrow cannot be addressed entirely through the approaches of yesterday.",
      "As society, technology, relationships, careers and the circumstances in which individuals live continue to evolve, educational institutions must increasingly think about the capabilities their students will need to navigate an uncertain and changing world.",
      "ProblemEx offers schools an opportunity to be part of an educational initiative that recognises this need and seeks to address it through a structured framework centred around Situational Intelligence.",
      "By adopting ProblemEx and becoming recognised as an INSI, a school takes a step towards broadening the educational experience it offers and acknowledging the importance of preparing students for the diverse situations they will encounter in life.",
      "The True Topper (TTT) seeks to work with institutions that are willing to look beyond the conventional boundaries of education and explore meaningful ways of nurturing capabilities that matter in real life.",
      "Be part of an educational approach that recognises that the future of education must not only be about what students learn, but also about how prepared they are to face life."
    ]
  }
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
            The Advantages of ProblemEx for Schools
          </span>
        </nav>

        {/* Hero Section Header */}
        <header className="mx-auto mt-6 max-w-5xl text-center sm:mt-10">
          <h1 className="bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-balance text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-[3.25rem]">
            The Advantages of ProblemEx for Schools
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-5 block h-1.5 w-20 rounded-full bg-gradient-to-r from-[#ed1c24] via-[#f97316] to-[#159447]"
          />
        </header>

        <div className="mx-auto mt-10 max-w-7xl space-y-14 sm:mt-16 sm:space-y-20">
          {schoolBenefits.map((section, index) => (
            <ScrollReveal key={section.title}>
              <section aria-labelledby={`school-benefit-${index}`} className="border-t border-[#d4e0e8] pt-8 sm:pt-10">
                <h2 id={`school-benefit-${index}`} className="text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl">
                  {section.title}
                </h2>
                <div className="mt-6 space-y-5 text-pretty text-[17px] leading-8 text-slate-700 sm:text-lg sm:leading-9">
                  {section.paragraphs.map((text, paragraphIndex) => (
                    <p className={paragraphIndex === section.paragraphs.length - 1 ? "font-semibold text-[#102b50]" : ""} key={text}>
                      {text}
                    </p>
                  ))}
                </div>
                {section.note && (
                  <p className="mt-5 border-l-2 border-[#159447] pl-4 text-sm leading-7 text-slate-600 sm:text-base">
                    <strong className="font-bold text-[#102b50]">NOTE:</strong> {section.note}
                  </p>
                )}
              </section>
            </ScrollReveal>
          ))}
        </div>
      </article>
    </main>
  );
}
