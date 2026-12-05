import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/navbar/navbar";
import { pillarFrameworks } from "../../pillar-data";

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

async function PillarDetailContent({ params }: PillarRouteProps) {
  const { framework: frameworkSlug, pillar: pillarSlug } = await params;
  const result = getPillar(frameworkSlug, pillarSlug);
  if (!result) notFound();

  const { framework, pillar, number } = result;
  const displayTitle = pillar.title.replace(/^Pillar\s+/, "");
  const subPillarGradients = [
    "linear-gradient(180deg, #ffbd5a 0%, #f47708 48%, #c8320b 100%)",
    "linear-gradient(180deg, #70c7ff 0%, #2478df 48%, #21439c 100%)",
    "linear-gradient(180deg, #70dfcb 0%, #168f83 48%, #075a59 100%)",
    "linear-gradient(180deg, #f0a1d0 0%, #b94b8d 48%, #71345f 100%)",
    "linear-gradient(180deg, #a9b5ff 0%, #626ed1 48%, #3a428b 100%)",
    "linear-gradient(180deg, #ffc976 0%, #dc861e 48%, #9e4e15 100%)",
  ];

  return (
    <article className="relative mx-auto w-full max-w-6xl py-3 sm:py-5">
        <nav aria-label="Breadcrumb" className="px-2 pt-3 text-sm text-slate-500">
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/">Home</Link>
          <span className="mx-2">/</span>
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/12-pillar-framework">The 12-Pillar Framework</Link>
          <span className="mx-2">/</span>
          <span>{framework.label}</span>
        </nav>

        <header className="mx-auto mt-3 max-w-6xl px-2 text-center sm:mt-4">
          <h1 className="mx-auto mt-1 max-w-6xl bg-gradient-to-r from-[#102b50] via-[#147b4b] to-[#159447] bg-clip-text text-left text-2xl font-extrabold leading-tight tracking-tight text-transparent sm:text-center sm:text-3xl lg:whitespace-nowrap lg:text-[2.65rem]">
            {displayTitle}
          </h1>
        </header>

        <section aria-labelledby="subpillars-heading" className="mx-auto mt-5 max-w-5xl sm:mt-6">
          <h2 id="subpillars-heading" className="text-xl font-extrabold tracking-tight text-[#102b50] sm:text-2xl">Sub-Pillars</h2>
          <div aria-hidden="true" className="mt-2 h-0.5 w-12 rounded-full bg-gradient-to-r from-[#d0ad63] to-[#147b4b]" />
          <ol className="mx-auto mt-3 max-w-3xl space-y-7 sm:mt-4 sm:space-y-8">
            {pillar.subPillars.map((subPillar, index) => (
              <li key={subPillar.title}>
                <Link
                  className="group relative isolate flex h-24 w-full items-center overflow-visible rounded-full border border-white/70 pl-[5.25rem] pr-1 shadow-[0_6px_0_rgba(31,41,55,0.42),0_14px_20px_rgba(31,41,55,0.2),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-5px_8px_rgba(0,0,0,0.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_0_rgba(31,41,55,0.4),0_18px_24px_rgba(31,41,55,0.25),inset_0_2px_3px_rgba(255,255,255,0.5),inset_0_-5px_8px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147b4b] focus-visible:ring-offset-2 sm:h-28 sm:pl-[6.5rem] sm:pr-2"
                  href={`/12-pillar-framework/${framework.slug}/pillar-${number}/subpillar-${index + 1}`}
                  style={{ backgroundImage: subPillarGradients[index % subPillarGradients.length] }}
                >
                  <span className="absolute left-0 top-1/2 z-20 flex h-[calc(100%_+_0.75rem)] w-[5.25rem] -translate-y-1/2 items-center justify-center rounded-l-full border-[3px] border-r-[4px] border-[#aaa] bg-[radial-gradient(circle_at_32%_25%,#fff_0%,#f0f0f0_43%,#d2d2d2_78%,#b5b5b5_100%)] px-1 text-center text-[2.5rem] font-black leading-none tracking-tight text-[#171717] shadow-[5px_5px_9px_rgba(20,20,20,0.42),inset_-6px_0_9px_rgba(25,25,25,0.2),inset_3px_3px_6px_rgba(255,255,255,0.95),inset_0_-4px_6px_rgba(30,30,30,0.16)] sm:w-[6.5rem] sm:text-5xl">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1 w-[82%] rounded-l-full border border-white/65 shadow-[inset_0_2px_4px_rgba(255,255,255,0.7)]" />
                    <span className="relative z-10">{subPillar.title.match(/^\d+(?:\.\d+)?/)?.[0] ?? `${number}.${index + 1}`}</span>
                  </span>
                  <span className="relative flex min-w-0 flex-1 items-center px-3 py-2 text-left text-sm font-extrabold uppercase leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:px-4 sm:py-3 sm:text-xl lg:text-2xl">
                    <span className="relative">{subPillar.title.replace(/^\d+(?:\.\d+)?\s*/, "")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

    </article>
  );
}

function PillarDetailFallback() {
  return (
    <article aria-busy="true" aria-label="Loading pillar details" className="mx-auto w-full max-w-6xl py-5 sm:py-10">
      <div className="h-5 w-64 animate-pulse rounded bg-slate-200" />
      <div className="mx-auto mt-12 h-12 max-w-3xl animate-pulse rounded bg-slate-200 sm:h-16" />
      <div className="mx-auto mt-16 h-8 w-44 animate-pulse rounded bg-slate-200" />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="h-32 animate-pulse rounded-full bg-slate-200" />
        <div className="h-32 animate-pulse rounded-full bg-slate-200" />
      </div>
    </article>
  );
}

export default function PillarDetailPage({ params }: PillarRouteProps) {
  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-12 pt-2 sm:px-6 sm:pt-3">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <Suspense fallback={<PillarDetailFallback />}>
        <PillarDetailContent params={params} />
      </Suspense>
    </main>
  );
}
