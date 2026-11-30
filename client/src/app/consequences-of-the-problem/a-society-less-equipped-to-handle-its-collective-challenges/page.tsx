import type { Metadata } from "next";
import Navbar from "@/app/components/navbar/navbar";
import { ProblemCardReturnLink } from "@/app/components/problem-card-navigation/problem-card-navigation";

type ConsequenceBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; intro: string; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

const point = {
    title: "A Society Less Equipped to Handle Its Collective Challenges",
    blocks: [
      { type: "paragraph", text: "The consequences of this problem do not end with individuals. They can extend to families, institutions, communities and society at large." },
      { type: "paragraph", text: "A society is ultimately made up of individuals. Their ability to think critically, make informed decisions, solve problems, communicate constructively, exercise responsibility, navigate differences and respond effectively to challenges influences the quality of the society they collectively create." },
      { type: "paragraph", text: "When individuals lack these abilities, the consequences can manifest in numerous ways." },
      { type: "paragraph", text: "Misunderstandings can escalate into conflicts. Differences of opinion can become hostility. Misinformation can influence collective decisions. People may become increasingly vulnerable to manipulation, prejudice, propaganda and divisive narratives. Everyday disagreements may become unnecessarily polarised. Citizens may struggle to evaluate public issues independently, exercise responsible judgement or engage constructively with others." },
      { type: "paragraph", text: "Families, workplaces, institutions and communities can all suffer when people lack the abilities to cooperate, resolve conflicts, exercise responsibility, respect differences and find practical solutions to shared challenges." },
      { type: "paragraph", text: "India, with its extraordinary diversity of languages, cultures, beliefs, traditions, economic circumstances and social realities, particularly requires individuals who can think independently, engage constructively, understand differing perspectives and navigate complex situations without allowing every difference to become a confrontation." },
      { type: "paragraph", text: "The challenges of society cannot be solved by individuals who are inadequately equipped to handle the challenges of their own lives." },
      { type: "paragraph", text: "And perhaps that is the larger consequence we must recognise: when we fail to systematically equip individuals to navigate real-life situations, we are not merely leaving gaps in their personal development. We may also be leaving gaps in the collective capability of the society they will eventually shape." },
    ],
  } as { title: string; blocks: ConsequenceBlock[] };
const description = (point.blocks.find((block) => block.type === "paragraph")?.text ?? "Explore a consequence of gaps in practical knowledge and real-life problem-solving skills.").slice(0, 160);
const parentPath = "/consequences-of-the-problem";
const slug = "a-society-less-equipped-to-handle-its-collective-challenges";

export const metadata: Metadata = {
  title: point.title,
  description,
  alternates: { canonical: parentPath + "/" + slug },
  openGraph: { siteName: "ProblemEx", title: point.title + " | ProblemEx", description, type: "article", images: [{ url: "/problemEx.png", alt: "ProblemEx practical learning programme" }] },
  twitter: { card: "summary_large_image", title: point.title + " | ProblemEx", description, images: ["/problemEx.png"] },
};

export default function Page() {
  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-3">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <article className="relative mx-auto w-full max-w-7xl py-8 sm:py-14">
        <ProblemCardReturnLink href={parentPath} targetId={"consequence-" + slug} className="inline-flex min-h-10 items-center rounded-full border border-[#d4e0e8] bg-white/80 px-4 py-2 text-sm font-semibold text-[#147b4b] transition hover:border-[#159447] hover:bg-white">Back to this consequence card</ProblemCardReturnLink>
        <header className="mx-auto mt-8 max-w-7xl border-b border-[#d4e0e8] pb-8 text-center sm:mt-10 sm:pb-10">
          <h1 className="mx-auto mt-0 max-w-7xl bg-gradient-to-r from-[#102b50] via-[#183b61] to-[#147b4b] bg-clip-text text-balance text-3xl font-extrabold leading-tight tracking-[-0.035em] text-transparent sm:text-5xl">{point.title}</h1>
          <span aria-hidden="true" className="mx-auto mt-6 block h-1.5 w-16 rounded-full bg-gradient-to-r from-[#ed1c24] to-[#159447]" />
        </header>
        <div className="mx-auto mt-8 max-w-7xl space-y-5 text-pretty text-[17px] leading-8 text-slate-700 sm:mt-10 sm:space-y-6 sm:text-lg sm:leading-9">
          {point.blocks.map((block, index) => (
            block.type === "paragraph" ? (
              <p className={index === point.blocks.length - 1 ? "rounded-2xl border-l-4 border-[#159447] bg-gradient-to-r from-emerald-50 via-white to-[#fff8e8] px-5 py-4 font-extrabold text-[#102b50] shadow-sm sm:px-7 sm:py-5" : ""} key={"paragraph-" + index}>{block.text}</p>
            ) : block.type === "list" ? (
              <div key={"list-" + index}>
                <p>{block.intro}</p>
                <ul className="mt-3 list-disc space-y-3 pl-6 marker:text-[#147b4b] sm:pl-8">{block.items.map((item) => <li className="pl-1" key={item}>{item}</li>)}</ul>
              </div>
            ) : (
              <blockquote className="rounded-2xl border-l-4 border-[#159447] bg-white/75 px-4 py-4 text-[#183b61] shadow-sm sm:px-6 sm:py-5" key={"quote-" + index}>
                <p className="whitespace-pre-line font-medium">{block.text}</p>
                {block.attribution && <cite className="mt-3 block text-sm font-semibold not-italic text-[#147b4b]">{block.attribution}</cite>}
              </blockquote>
            )
          ))}
        </div>
      </article>
    </main>
  );
}
