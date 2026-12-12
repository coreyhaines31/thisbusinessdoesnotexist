import type { Metadata } from "next";
import Link from "next/link";
import { getAllCompanies } from "@/lib/companies";
import { AboutThisDemo } from "@/components/AboutThisDemo";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Corey Haines built This Business Does Not Exist, the AI-generated fake company demo, and what the name means.",
  alternates: { canonical: "/about" },
};

const RELATED_TOOLS = [
  { href: "https://swipewell.app/", name: "SwipeWell", body: "swipe file software." },
  { href: "https://sitesusing.com/", name: "SitesUsing", body: "find websites by tech stack." },
  { href: "https://frombaxter.com/", name: "Baxter", body: "website intelligence." },
];

const linkClass = "text-white underline underline-offset-4 hover:opacity-80";

export default function AboutPage() {
  const count = getAllCompanies().length;
  return (
    <>
      <div className="min-h-screen bg-neutral-950 px-6 py-14 text-white">
        <div className="mx-auto max-w-2xl">
          <Link href="/" className="text-sm font-bold tracking-tight opacity-90 hover:opacity-100">
            This business does not exist.
          </Link>
          <h1 className="mt-10 text-3xl font-bold tracking-tight md:text-5xl">
            About This Business Does Not Exist
          </h1>

          <div className="mt-8 space-y-10 leading-relaxed text-neutral-300">
            <section>
              <h2 className="text-lg font-semibold text-white">What it is</h2>
              <p className="mt-3">
                Every refresh shows you a complete, AI-generated fake company: name, logo, brand,
                homepage and all. None of it is real. There are {count} of them in the{" "}
                <Link href="/all" className={linkClass}>
                  catalog
                </Link>
                , and a free{" "}
                <a href="/api" className={linkClass}>
                  JSON API
                </a>{" "}
                if you want them in your own project.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white">Why I built it</h2>
              <p className="mt-3">
                There are tools that make up a company name or a logo, but nothing that makes the
                whole company hang together. The startup version of the &ldquo;This X Does Not
                Exist&rdquo; sites came out around 2019 and is gone now. So I built the full
                version: one click, one believable company that doesn&apos;t exist.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white">What the name means</h2>
              <p className="mt-3">
                It&apos;s a nod to the &ldquo;This X Does Not Exist&rdquo; family of sites, and
                it&apos;s literal. Every business you see here is fiction.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white">Who made it</h2>
              <p className="mt-3">
                I&apos;m Corey Haines. I run Conversion Factory, a marketing agency for B2B SaaS
                companies, and I write Swipe Files, a newsletter where I break down real-world
                marketing strategies. I spent years as a marketer before I learned to code, and now I
                build software too, like This Business Does Not Exist. You can read more about me at{" "}
                <a href="https://corey.co/" className={linkClass}>
                  corey.co
                </a>
                , along with{" "}
                <a href="https://corey.co/projects" className={linkClass}>
                  everything I&apos;ve built
                </a>
                .
              </p>
              <p className="mt-3">
                Building marketing tools is my passion now. For a long time, most marketing tools were
                built by people who aren&apos;t marketers, and they don&apos;t understand marketing the
                same way. I&apos;m building the marketing tools I wish I had.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white">More marketing &amp; growth tools</h2>
              <ul className="mt-3 space-y-1">
                {RELATED_TOOLS.map((tool) => (
                  <li key={tool.href}>
                    <a href={tool.href} className={linkClass}>
                      {tool.name}
                    </a>
                    : {tool.body}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                The rest are on{" "}
                <a href="https://corey.co/projects#marketing-growth-tools" className={linkClass}>
                  my projects page
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
      <AboutThisDemo />
    </>
  );
}
