import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { studentPillars } from "@/app/12-pillar-framework/pillar-data";

const COPYRIGHT_YEAR = 2026;

const exploreLinks = [
  { label: "What Is the Problem?", href: "/problem" },
  { label: "Consequences of the Problem", href: "/consequences-of-the-problem" },
  { label: "The ProblemEx Solution", href: "/solution" },
  { label: "What ProblemEx Is Not", href: "/what-problemex-is-not" },
  { label: "Core Philosophy", href: "/core-philosophy-of-problemex" },
  { label: "12-Pillar Framework", href: "/12-pillar-framework" },
];

const moreLinks = [
  { label: "Learning Approach", href: "/problemex-learning-approach-and-methodologies" },
  { label: "Outcomes and Benefits", href: "/outcomes-and-benefits" },
  { label: "How ProblemEx Is Different", href: "/how-problemex-is-different" },
  { label: "Structure and Delivery", href: "/structure-and-delivery-of-problemex" },
  { label: "For Schools", href: "/advantages-of-problemex-for-schools" },
  { label: "Get in Touch", href: "/get-in-touch" },
];

const pillarLinks = studentPillars.map((pillar, index) => ({
  label: pillar.title.replace(/^Pillar\s+/, ""),
  href: `/12-pillar-framework/student-framework/pillar-${index + 1}`,
}));

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/thetruetopper/" },
  { name: "Instagram", href: "https://www.instagram.com/thetruetopper/" },
  { name: "YouTube", href: "https://www.youtube.com/@thetruetopper" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/thetruetopper/" },
  { name: "X", href: "https://x.com/TheTrueTopper" },
] as const;

function SocialIcon({ name }: { name: (typeof socialLinks)[number]["name"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
      {name === "Facebook" && <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8h3.2Z" />}
      {name === "Instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.8" r="1.2" /></>}
      {name === "YouTube" && <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1a31 31 0 0 0-.5 4.9A31 31 0 0 0 1 17a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0 .5-5 31 31 0 0 0-.5-4.9ZM9.7 15.6V8.4l6.2 3.6-6.2 3.6Z" />}
      {name === "LinkedIn" && <path d="M20.45 3H3.55A.55.55 0 0 0 3 3.55v16.9c0 .3.25.55.55.55h16.9c.3 0 .55-.25.55-.55V3.55a.55.55 0 0 0-.55-.55ZM8.34 18H5.67V9.4h2.67ZM7 8.23a1.55 1.55 0 1 1 .02-3.1 1.55 1.55 0 0 1-.02 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22V18H10V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.09Z" />}
      {name === "X" && <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L1 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />}
    </svg>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-8 items-center text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102b4e]"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#102b4e] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <Link href="/" aria-label="ProblemEx by The True Topper home" className="inline-flex max-w-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
              <Image alt="ProblemEx by The True Topper" className="h-20 w-auto max-w-full object-contain" height={280} priority={false} src="/problembyttt-logo.png" width={1059} />
            </Link>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Practical learning for understanding real-life challenges and building useful ways to respond.
            </p>
            <Link
              href="/get-in-touch"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/60 px-5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-200 hover:bg-cyan-300 hover:text-[#102b4e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102b4e]"
            >
              Get in touch <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>

          <nav aria-label="ProblemEx pages">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Explore</h2>
            <ul className="mt-4 space-y-1">
              {exploreLinks.map((link) => <FooterLink key={link.href} href={link.href}>{link.label}</FooterLink>)}
            </ul>
          </nav>

          <nav aria-label="More ProblemEx pages">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">More to explore</h2>
            <ul className="mt-4 space-y-1">
              {moreLinks.map((link) => <FooterLink key={link.href} href={link.href}>{link.label}</FooterLink>)}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Follow The True Topper</h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
              Follow The True Topper on social media for updates and ideas.
            </p>
            <ul className="mt-5 flex flex-wrap gap-3" aria-label="The True Topper social media">
              {socialLinks.map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name}: The True Topper (opens in a new tab)`}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-slate-100 transition-colors hover:border-cyan-300 hover:bg-cyan-300 hover:text-[#102b4e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102b4e]"
                  >
                    <SocialIcon name={name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label="ProblemEx pillars" className="mt-10 border-t border-white/15 pt-7">
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-white">The 12 Pillars</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
            {pillarLinks.map((pillar) => <FooterLink key={pillar.href} href={pillar.href}>{pillar.label}</FooterLink>)}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {COPYRIGHT_YEAR} ProblemEx by The True Topper. All rights reserved.</p>
          <Link href="/" className="w-fit transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
            Back to home
          </Link>
        </div>
      </div>
    </footer>
  );
}
