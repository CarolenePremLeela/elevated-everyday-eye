import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";

const flagshipProjects = [
  {
    name: "Nrolled",
    domain: "B2B Platform",
    summary:
      "Led end-to-end software architecture and engineering delivery for a B2B enterprise platform, overseeing the core business website and custom internal CRM workflows.",
    deliverables: [
      "Core business website",
      "Custom internal CRM workflows",
      "Platform architecture and engineering delivery",
    ],
  },
  {
    name: "Kleanly",
    domain: "B2C Service Platform",
    summary:
      "Directed full-lifecycle development of customer-facing native mobile apps, service-booking web portals, and operational management tools.",
    deliverables: [
      "Customer-facing native mobile apps",
      "Service-booking web portals",
      "Operational management tools",
    ],
  },
  {
    name: "Frndly",
    domain: "Social & Referral Marketing",
    summary:
      "Spearheaded native mobile app development and digital marketing infrastructure powered by multi-tier referral tracking engines.",
    deliverables: [
      "Native mobile app development",
      "Digital marketing infrastructure",
      "Multi-tier referral tracking engines",
    ],
  },
  {
    name: "Medivaya",
    domain: "HealthTech Startup (India)",
    summary:
      "Led technical execution for a healthcare startup platform bringing international clinical and medical guidelines to healthcare professionals in India.",
    deliverables: [
      "Healthcare startup platform",
      "International clinical and medical guidelines",
      "Resources for healthcare professionals in India",
    ],
  },
];

const LeadershipProjects = () => (
  <section
    id="leadership-projects"
    className="scroll-mt-16 border-y border-border bg-card/55 px-6 py-24 md:py-32"
  >
    <div className="container mx-auto max-w-7xl">
      <SectionHeading
        number="03"
        title="Leadership & Flagship Projects"
        note="From 78+ delivered projects to leading cross-platform software ecosystems."
      />

      <div className="mb-10 max-w-3xl text-lg leading-7 text-muted-foreground">
        Four distinct ecosystems now bring together customer apps, business websites,
        CRMs, booking portals, referral systems, and specialist healthcare platforms.
      </div>

      <div className="grid grid-cols-1 border-l border-t border-border md:grid-cols-2">
        {flagshipProjects.map((project, index) => (
          <article
            key={project.name}
            aria-labelledby={`flagship-project-${index}`}
            className="flex h-full flex-col border-b border-r border-border bg-paper/60 p-6 transition-colors hover:bg-paper md:p-8"
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <span className="font-display text-4xl text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Badge variant="outline" className="border-primary/40 text-primary">
                {project.domain}
              </Badge>
            </div>

            <h3
              id={`flagship-project-${index}`}
              className="font-display text-3xl leading-tight text-primary"
            >
              {project.name}
            </h3>
            <p className="mt-2 font-mono text-[10px] uppercase text-burgundy">
              Technical Team Lead
            </p>
            <p className="mt-5 leading-7 text-muted-foreground">{project.summary}</p>

            <div className="mt-7 border-t border-border pt-5">
              <h4 className="font-mono text-[10px] uppercase text-muted-foreground">
                Leadership scope & deliverables
              </h4>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-3 text-sm text-foreground"
                  >
                    <span className="text-burgundy" aria-hidden="true">—</span>
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default LeadershipProjects;