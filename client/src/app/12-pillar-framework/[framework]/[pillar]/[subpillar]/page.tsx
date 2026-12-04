import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/navbar/navbar";
import { pillarFrameworks } from "../../../pillar-data";

type SubPillarRouteProps = {
  params: Promise<{ framework: string; pillar: string; subpillar: string }>;
};

function getSubPillar(frameworkSlug: string, pillarSlug: string, subPillarSlug: string) {
  const framework = pillarFrameworks.find((item) => item.slug === frameworkSlug);
  const pillarNumber = Number(pillarSlug.replace(/^pillar-/, ""));
  const pillar = framework?.pillars[pillarNumber - 1];
  const subPillarNumber = Number(subPillarSlug.replace(/^subpillar-/, ""));
  const subPillar = pillar?.subPillars[subPillarNumber - 1];

  if (
    !framework ||
    !pillar ||
    !subPillar ||
    pillarSlug !== `pillar-${pillarNumber}` ||
    subPillarSlug !== `subpillar-${subPillarNumber}`
  ) return null;

  return { framework, pillar, pillarNumber, subPillar, subPillarNumber };
}

export function generateStaticParams() {
  return pillarFrameworks.flatMap((framework) =>
    framework.pillars.flatMap((pillar, pillarIndex) =>
      pillar.subPillars.map((_, subPillarIndex) => ({
        framework: framework.slug,
        pillar: `pillar-${pillarIndex + 1}`,
        subpillar: `subpillar-${subPillarIndex + 1}`,
      })),
    ),
  );
}

export async function generateMetadata({ params }: SubPillarRouteProps): Promise<Metadata> {
  const { framework: frameworkSlug, pillar: pillarSlug, subpillar: subPillarSlug } = await params;
  const result = getSubPillar(frameworkSlug, pillarSlug, subPillarSlug);
  if (!result) return { title: "Sub-Pillar not found" };

  const canonical = `/12-pillar-framework/${result.framework.slug}/${pillarSlug}/${subPillarSlug}`;
  return {
    title: result.subPillar.title,
    description: result.subPillar.title,
    alternates: { canonical },
    openGraph: {
      siteName: "ProblemEx",
      title: `${result.subPillar.title} | ProblemEx`,
      description: result.subPillar.title,
      type: "article",
      images: [{ url: "/problemEx.png", alt: result.subPillar.title }],
    },
  };
}

export default async function SubPillarDetailPage({ params }: SubPillarRouteProps) {
  const { framework: frameworkSlug, pillar: pillarSlug, subpillar: subPillarSlug } = await params;
  const result = getSubPillar(frameworkSlug, pillarSlug, subPillarSlug);
  if (!result) notFound();

  const { framework, pillar, pillarNumber, subPillar, subPillarNumber } = result;
  const pillarTitle = pillar.title.replace(/^Pillar\s+/, "");

  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-[#f3f7fa] px-4 pb-12 pt-2 sm:px-6 sm:pt-3">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[100px]" />
      <Navbar />
      <article className="relative mx-auto w-full max-w-5xl py-5 sm:py-10">
        <nav aria-label="Breadcrumb" className="px-2 pt-3 text-sm text-slate-500">
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/">Home</Link>
          <span className="mx-2">/</span>
          <Link className="font-semibold text-[#147b4b] hover:underline" href="/12-pillar-framework">The 12-Pillar Framework</Link>
          <span className="mx-2">/</span>
          <Link className="font-semibold text-[#147b4b] hover:underline" href={`/12-pillar-framework/${framework.slug}/pillar-${pillarNumber}`}>{framework.label} · {pillarTitle}</Link>
        </nav>

        <header className="px-2 py-10 text-center sm:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#147b4b]">{framework.label} · Pillar {pillarNumber} · Sub-Pillar {subPillarNumber}</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-balance text-3xl font-extrabold tracking-tight text-[#102b50] sm:text-5xl">{subPillar.title}</h1>
        </header>

        <div className="flex justify-center">
          <Link className="inline-flex min-h-11 items-center rounded-full bg-[#147b4b] px-5 text-sm font-bold text-white transition hover:bg-[#10643d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#147b4b] focus-visible:ring-offset-2" href={`/12-pillar-framework/${framework.slug}/pillar-${pillarNumber}`}>
            Back to {pillarTitle}
          </Link>
        </div>
      </article>
    </main>
  );
}
