import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/app/components/navbar/navbar";
import ScrollReveal from "@/app/components/scroll-reveal/scroll-reveal";
import MethodologyInteractiveMap from "./methodology-interactive-map";





const learningApproachDescription =
  "Explore the ProblemEx learning approach and nine practical methodologies, including real-life case studies, discussions, decision-making, simulations, hands-on activities, field learning, collaboration and feedback.";

const learningApproachKeywords = [
  "ProblemEx learning approach",
  "ProblemEx learning methodologies",
  "practical learning for real-life situations",
  "experiential learning and field-based learning",
  "real-life case studies and simulations",
  "interactive discussions and brainstorming",
  "decision-making and problem-solving techniques",
  "hands-on activities and gamified learning",
  "collaborative learning and team activities",
  "feedback reflection and learning reinforcement",
  "Situational Intelligence learning",
];

const methodologies = [
  {
    title: "Learning Through Real-Life Stories, Examples, Case Studies and Situations",
    text: "We use real-life stories, incidents, examples, illustrations, case studies and hypothetical situations to bring learning to life. From everyday dilemmas and relatable experiences to unusual incidents, intriguing stories and complex real-world situations, we use these to introduce concepts, stimulate curiosity, encourage thinking and help participants understand how different situations unfold and how they can be navigated.",
  },
  {
    title: "Interactive Discussions, Debates and Brainstorming",
    text: "Learning at ProblemEx is not a one-way street where trainers speak and participants simply listen. We encourage participants to question, express opinions, debate ideas, challenge assumptions, share experiences, brainstorm solutions and explore different perspectives. Our sessions are designed to stimulate curiosity, encourage independent thinking and make participants active contributors to the learning process.",
  },
  {
    title: "Decision-Making and Problem-Solving Techniques",
    text: "Making decisions and solving problems are among the most important abilities required to navigate real life, yet we often make decisions without adequately evaluating the factors that matter, or spend far too much time deliberating over them. At ProblemEx, we explore practical techniques for making better decisions, identifying and analysing problems, breaking complex problems into manageable components, distinguishing symptoms from underlying issues, evaluating options, recognising biases, avoiding common decision-making traps and arriving at more effective solutions.",
  },
  {
    title: "Demonstrations and Guided Practice",
    text: "Sometimes, the best way to learn something is to see how it is done and then try it yourself. Wherever appropriate, our trainers demonstrate techniques, skills, approaches and processes, explain how they work, guide participants through their application and provide opportunities to practise, make mistakes, improve and develop confidence.",
  },
  {
    title: "Role Plays and Simulations",
    text: "What would you do if you were confronted with a difficult conversation, an unexpected crisis, a conflict, a negotiation or a challenging situation? Through role plays and simulations, participants step into different roles, experience situations first-hand, interact with others, make decisions and respond to challenges in a controlled learning environment, without having to face the actual consequences of those situations in real life.",
  },
  {
    title: "Hands-On Activities, Exercises, Challenges and Gamified Learning",
    text: "We incorporate hands-on activities, practical exercises, games, challenges, puzzles, tasks, competitions and gamified learning experiences wherever appropriate to make learning engaging, exciting and participatory. These activities may require participants to think creatively, solve problems, apply knowledge, collaborate, make decisions, work under constraints and accomplish specific objectives, while learning through the process itself.",
  },
  {
    title: "Experiential and Field-Based Learning",
    text: "Learning need not always happen within four walls. Wherever appropriate, we take learning beyond the conventional classroom through field visits, real-world exposure, observation, interactions, practical experiences and activities in actual environments. These experiences enable participants to encounter the realities of the world, observe how things work, interact with people and situations, and learn from experiences that cannot always be recreated within a classroom.",
  },
  {
    title: "Collaborative Learning, Group Projects and Team Activities",
    text: "Participants may work individually, in pairs or in groups to undertake assignments, projects, tasks, challenges, research, investigations and other activities. They learn to collaborate, communicate, share responsibilities, exchange ideas, deal with differing opinions, contribute towards collective objectives and learn from one another's strengths, experiences and perspectives.",
  },
  {
    title: "Feedback, Reflection and Learning Reinforcement",
    text: "Learning does not end when an activity, exercise or session is over. We encourage participants to reflect upon their experiences, decisions, responses, mistakes and outcomes. Through trainer feedback, peer feedback, discussions, reviews, reflection, takeaways and reinforcement activities, participants identify what they did well, what they could have done differently, what they learnt and how they can apply those lessons in future situations.",
  },
];

const methodologyAccents = ["#147b4b", "#159497", "#ed1c24", "#d99b16", "#147b4b", "#159497", "#ed1c24", "#d99b16", "#147b4b"];
const sectionHeading =
  "text-balance text-2xl font-extrabold tracking-tight text-[#102b50] sm:text-3xl";

function SectionContent() {
  return (
    <div className="mx-auto mt-5 w-full max-w-7xl space-y-14 text-left sm:mt-8 sm:space-y-20">
      <ScrollReveal>
        <section className="relative isolate py-4 sm:py-6">
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 -z-10 h-56 w-56 rounded-full bg-[#159447]/[0.07] blur-3xl sm:h-72 sm:w-72" />
          <div className="relative w-full">
            <h2 className={sectionHeading}>Our Learning Approach</h2>
            <div className="mt-6 space-y-5 text-pretty text-[17px] leading-7 text-slate-700 sm:mt-8 sm:text-[19px] sm:leading-8">
              <p>At ProblemEx, we believe that learning how to handle real-life situations cannot be achieved simply by listening to lectures, reading textbooks or memorising information. It requires an individual to think, question, explore, experiment, make decisions, experience situations, learn from mistakes and, most importantly, apply knowledge in real life.</p>
              <p>That is why ProblemEx goes beyond conventional classroom teaching. Our learning approach is designed to make learning engaging, interactive, practical, relatable and participatory. Rather than merely telling participants what they should know or do, we endeavour to place them in situations, expose them to ideas, challenge their thinking, encourage them to explore possibilities and equip them with the abilities to figure things out for themselves.</p>
              <p className="relative mt-7 border-l-[3px] border-[#ed1c24] py-1 pl-5 text-lg font-extrabold leading-8 text-[#102b50] sm:mt-9 sm:pl-6 sm:text-xl sm:leading-9">Depending upon the situation, subject, learning objectives and participant profile, we employ a combination of the following learning methodologies:</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <section aria-labelledby="learning-methodologies-heading">
        <ScrollReveal>
          <div className="mb-8 flex flex-col gap-3 border-b border-[#d7e4e8] pb-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <h2 className={sectionHeading} id="learning-methodologies-heading">Our Learning Methodologies</h2>
            <span aria-hidden="true" className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#ed1c24] via-[#d99b16] to-[#159447] sm:mb-2" />
          </div>
        </ScrollReveal>
        <ol className="learning-method-spine relative space-y-2 before:absolute before:bottom-5 before:left-[1.25rem] before:top-5 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-[#147b4b] before:via-[#159497] before:to-[#ed1c24] sm:space-y-3 sm:before:left-[1.5rem]">
          {methodologies.map((methodology, index) => (
            <li id={`methodology-${index + 1}`} className="group relative grid list-none scroll-mt-28 rounded-2xl border-b border-[#dce6e9] py-6 transition-all duration-500 last:border-b-0 sm:scroll-mt-32 sm:py-8 grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-x-5 lg:grid-cols-[4rem_minmax(16rem,0.8fr)_minmax(0,1.2fr)]" key={methodology.title}>
              <span aria-hidden="true" className="relative z-10 col-start-1 mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-white text-sm font-extrabold text-[#102b50] shadow-[0_5px_16px_rgba(16,43,80,0.16)] ring-2 ring-[color:var(--methodology-accent)]/30 transition duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-[0_12px_22px_rgba(16,43,80,0.22)] sm:ml-1 sm:h-12 sm:w-12 sm:text-base" style={{ color: methodologyAccents[index], "--methodology-accent": methodologyAccents[index] } as React.CSSProperties}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <ScrollReveal className="col-start-2 min-w-0 lg:col-span-2 lg:grid lg:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] lg:gap-x-7" delay={(index % 3) * 55}>
                <h3 className="min-w-0 text-balance text-lg font-extrabold leading-snug text-[#102b50] transition-colors duration-300 group-hover:text-[#147b4b] sm:text-xl">{methodology.title}</h3>
                <p className="mt-3 min-w-0 text-pretty text-base leading-7 text-slate-600 lg:col-start-2 lg:row-start-1 lg:mt-0">{methodology.text}</p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </section>

      <MethodologyInteractiveMap />

      <ScrollReveal>
        <section className="relative isolate overflow-hidden rounded-[2rem] border-y border-[#dce8e8] bg-gradient-to-r from-[#eef5f7] via-white to-[#eef7f1] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <span aria-hidden="true" className="absolute -right-12 -top-14 -z-10 h-48 w-48 rounded-full bg-[#159497]/10 blur-3xl" />
          <h2 className={sectionHeading}>Learning That Goes Beyond the Classroom</h2>
          <div className="mt-6 max-w-6xl space-y-5 text-pretty text-[17px] leading-7 text-slate-700 sm:text-[19px] sm:leading-8">
            <p>At ProblemEx, we want learning to be more than an interesting session, a memorable activity or a collection of concepts. We want participants to think differently, develop practical abilities, gain confidence, learn from their experiences and progressively become better equipped to navigate real-life situations.</p>
            <p className="border-l-4 border-[#159447] py-1 pl-4 text-lg font-extrabold leading-snug text-[#147b4b] sm:pl-5 sm:text-xl">Because ultimately, the purpose of ProblemEx is not simply to teach you about life. It is to help you become better equipped to handle it.</p>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}


export const metadata: Metadata = {
  title: "The ProblemEx Learning Approach and Methodologies",
  description: learningApproachDescription,
  alternates: { canonical: "/problemex-learning-approach-and-methodologies" },
  openGraph: {
    siteName: "ProblemEx",
    title: "The ProblemEx Learning Approach and Methodologies | ProblemEx",
    description: learningApproachDescription,
    type: "article",
    images: [{ url: "/problemEx.png", alt: "ProblemEx practical learning programme" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The ProblemEx Learning Approach and Methodologies | ProblemEx",
    description: learningApproachDescription,
    images: ["/problemEx.png"],
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl ? new URL("/", siteUrl).toString() : undefined },
    { "@type": "ListItem", position: 2, name: "The ProblemEx Learning Approach and Methodologies", item: siteUrl ? new URL("/problemex-learning-approach-and-methodologies", siteUrl).toString() : undefined },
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
const problemIndex = 6;
function pathFor(slug: string) { return slug === "problem" ? "/problem" : "/" + slug; }

export default function Page() {
  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-3">
      {siteUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <section className="relative mx-auto w-full max-w-7xl py-2 sm:py-4">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-2 pt-3 text-sm text-slate-500"><Link className="font-semibold text-[#147b4b] hover:underline" href="/">Home</Link><span className="mx-2">/</span><span aria-current="page">The ProblemEx Learning Approach and Methodologies</span></nav>
        <header className="px-2 py-7 text-center sm:py-10"><h1 className="mx-auto inline-block bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-balance text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">The ProblemEx Learning Approach and Methodologies</h1></header>
        {
          <SectionContent />
        }
        
      </section>
    </main>
  );
}
