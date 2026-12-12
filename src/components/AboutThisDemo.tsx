import Link from "next/link";

// Corey's other marketing & growth tools. Plain followed links, same tab.
// Kept in one small, quiet section outside the fictional company's own
// footer so the illusion holds.
const MARKETING_GROWTH_TOOLS = [
  { href: "https://tracerkit.com/", label: "TracerKit" },
  { href: "https://endpointforms.com/", label: "Endpoint Forms" },
  { href: "https://headstream.app/", label: "Headstream" },
  { href: "https://partnertide.com/", label: "PartnerTide" },
  { href: "https://swipewell.app/", label: "SwipeWell" },
  { href: "https://sitesusing.com/", label: "SitesUsing" },
  { href: "https://frombaxter.com/", label: "Baxter" },
  { href: "https://martechhunt.com/", label: "MartechHunt" },
  { href: "https://heymarketers.com/", label: "Hey Marketers" },
];

const linkClass = "underline-offset-4 hover:text-white hover:underline";

export function AboutThisDemo() {
  return (
    <section
      aria-labelledby="about-this-demo"
      className="bg-neutral-950 px-4 py-6 text-xs text-neutral-400"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3">
        <h2 id="about-this-demo" className="font-semibold text-neutral-200">
          About this demo
        </h2>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/about" className={linkClass}>
            About
          </Link>
          <a href="https://corey.co/" className={linkClass}>
            Built by Corey Haines
          </a>
          <a
            href="https://corey.co/projects#marketing-growth-tools"
            className={linkClass}
          >
            More of my projects
          </a>
        </p>
        <nav aria-label="More marketing & growth tools">
          <span className="mr-3 text-neutral-300">More marketing &amp; growth tools</span>
          <span className="inline-flex flex-wrap gap-x-4 gap-y-1">
            {MARKETING_GROWTH_TOOLS.map((tool) => (
              <a key={tool.href} href={tool.href} className={linkClass}>
                {tool.label}
              </a>
            ))}
          </span>
        </nav>
      </div>
    </section>
  );
}
