import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/navbar/navbar";
import { pillarFrameworks } from "../../pillar-data";
import PillarSpeechInfographic from "../../subpillar-speech-infographic";

type PillarRouteProps = {
  params: Promise<{ framework: string; pillar: string }>;
};

function getPillar(frameworkSlug: string, pillarSlug: string) {
  const framework = pillarFrameworks.find((item) => item.slug === frameworkSlug);
  const number = Number(pillarSlug.replace(/^pillar-/, ""));
  const pillar = framework?.pillars[number - 1];

  if (!framework || !pillar || pillarSlug !== `pillar-${number}`) return null;
  return { framework, pillar, number };
}

export function generateStaticParams() {
  return pillarFrameworks.flatMap((framework) =>
    framework.pillars.map((_, index) => ({
      framework: framework.slug,
      pillar: `pillar-${index + 1}`,
    })),
  );
}

export async function generateMetadata({ params }: PillarRouteProps): Promise<Metadata> {
  const { framework: frameworkSlug, pillar: pillarSlug } = await params;
  const result = getPillar(frameworkSlug, pillarSlug);
  if (!result) return { title: "Pillar not found" };

  const title = result.pillar.title.replace(/^Pillar\s+/, "");
  const canonical = `/12-pillar-framework/${result.framework.slug}/${pillarSlug}`;
  return {
    title: `${title} | ${result.framework.label}`,
    description: title,
    alternates: { canonical },
    openGraph: {
      siteName: "ProblemEx",
      title: `${title} | ${result.framework.label} | ProblemEx`,
      description: title,
      type: "article",
      images: [{ url: "/problemEx.png", alt: title }],
    },
  };
}

export default async function PillarDetailPage({ params }: PillarRouteProps) {
  const { framework: frameworkSlug, pillar: pillarSlug } = await params;
  const result = getPillar(frameworkSlug, pillarSlug);
  if (!result) notFound();

  const { framework, pillar, number } = result;
  const displayTitle = pillar.title.replace(/^Pillar\s+/, "");

  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-12 pt-2 sm:px-6 sm:pt-3">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <article className="relative mx-auto w-full max-w-6xl py-5 sm:py-10">
        <nav aria-label="Breadcrumb" className="px-2 pt-3 text-sm text-slate-500">
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/">Home</Link>
          <span className="mx-2">/</span>
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/12-pillar-framework">The 12-Pillar Framework</Link>
          <span className="mx-2">/</span>
          <span>{framework.label}</span>
        </nav>

        <header className="px-2 py-8 text-center sm:py-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#147b4b]">{framework.label} · Pillar {number}</p>
          <h1 className="mx-auto mt-3 max-w-5xl bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-balance text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            {displayTitle}
          </h1>
        </header>

        <section aria-labelledby="subpillars-heading" className="mx-auto max-w-4xl border-t border-[#cbd9e2] pt-7 sm:pt-9">
          <h2 id="subpillars-heading" className="text-2xl font-extrabold text-[#102b50] sm:text-3xl">Sub-Pillars</h2>
          <div className="mt-6">
            <PillarSpeechInfographic
              frameworkSlug={framework.slug}
              index={number - 1}
              pillarNumber={number}
              subPillars={pillar.subPillars}
              title={pillar.title}
            />
          </div>
        </section>

        <div className="mx-auto mt-9 flex max-w-4xl flex-wrap gap-4">
          <Link className="inline-flex min-h-11 items-center rounded-full bg-[#147b4b] px-5 text-sm font-bold text-white transition hover:bg-[#10643d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147b4b] focus-visible:ring-offset-2" href="/12-pillar-framework">
            Back to the 12-Pillar Framework
          </Link>
          <Link className="inline-flex min-h-11 items-center rounded-full border border-[#147b4b]/40 px-5 text-sm font-bold text-[#147b4b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147b4b] focus-visible:ring-offset-2" href={`/12-pillar-framework/${framework.slug}/pillar-${number === 12 ? 1 : number + 1}`}>
            Next Pillar
          </Link>
        </div>
      </article>
    </main>
  );
}
