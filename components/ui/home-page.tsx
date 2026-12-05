import Image from "next/image";
import Link from "next/link";
import {
  ConeStriped,
  FileEarmarkCheck,
  GeoAlt,
  PatchCheckFill,
  ShieldCheck,
} from "react-bootstrap-icons";

import Action from "@/components/ui/action";
import FaqAccordion from "@/components/ui/faq-accordion";
import ProjectCarousel from "@/components/ui/project-carousel";
import ScrollRevealInit from "@/components/ui/scroll-reveal-init";
import {
  CONTAINER,
  CONTENT_GAP,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui/section";
import StatCounters from "@/components/ui/stat-counters";
import TestimonialCarousel from "@/components/ui/testimonial-carousel";
import { CREDENTIAL_LOGOS } from "@/lib/credential-logos";

const TRUST_BADGES = [
  "DCA Licensed",
  "SBE Approved",
  "OSHA Certified",
  "Fully Insured",
];

const HERO_HIGHLIGHTS = [
  { step: "01", title: "Whole-home renovation" },
  { step: "02", title: "Kitchens & baths" },
  { step: "03", title: "Concrete & Driveways" },
];

const SERVICES = [
  {
    step: "01",
    slug: "whole-home-renovation",
    title: "Whole-Home Renovation",
    description:
      "Full structural renovations and gut rebuilds. Planning, permitting, framing, and finish work, keeping what's worth keeping.",
  },
  {
    step: "02",
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    description:
      "Custom cabinetry, integrated appliances, and stone counters, laid out for how you actually cook.",
  },
  {
    step: "03",
    slug: "bathroom-renovation",
    title: "Bathroom Renovation",
    description:
      "Custom tile work, glass walk-in enclosures, heated floors, and fixtures that hold up after the first winter.",
  },
  {
    step: "04",
    slug: "basement-finishing",
    title: "Basement Finishing",
    description:
      "Media rooms, home gyms, and in-law suites. Proper egress and moisture barriers go in before anything pretty does.",
  },
  {
    step: "05",
    slug: "room-additions",
    title: "Room Additions",
    description:
      "Second-story pop-tops, sunrooms, and wing expansions framed to meet your existing roofline instead of fighting it.",
  },
  {
    step: "06",
    slug: "exterior-renovation",
    title: "Exterior Renovation",
    description:
      "Porches, entry stairs, masonry, walkways, and driveways, rebuilt to take the weather.",
  },
];

const PORTFOLIO_PROJECTS = [
  {
    tag: "Kitchen remodel",
    title: "White Kitchen With Quartz Island",
    description:
      "White cabinetry to the ceiling, a farmhouse sink, a professional range under a custom hood, and a large quartz island.",
    image: "/images/projects/kitchen-island-hood.webp",
    alt: "Renovated white kitchen with a quartz island, farmhouse sink, and custom range hood.",
  },
  {
    tag: "Bathroom renovation",
    title: "Marble-Look Bath With Soaking Tub",
    description:
      "Large-format polished tile from floor to ceiling, a tiled shower niche, crown molding, and a white quartz vanity.",
    image: "/images/projects/bath-marble-tub.webp",
    alt: "Bathroom with polished marble-look tile walls, a tiled niche, a bathtub, and a white vanity.",
  },
  {
    tag: "Bathroom renovation",
    title: "Lit-Mirror Bath With Walk-In Shower",
    description:
      "Porcelain tile, a built-in shower seat, an LED mirror, and a white vanity with deep storage drawers.",
    image: "/images/projects/bath-lit-mirror-tan.webp",
    alt: "Bathroom with a white vanity, backlit mirror, window, and a tiled walk-in shower with a bench.",
  },
  {
    tag: "Kitchen remodel",
    title: "Open Kitchen With Granite Island",
    description:
      "White high-gloss cabinets, a granite-topped island, integrated appliances, and polished marble-look tile underfoot.",
    image: "/images/projects/kitchen-marble-floor.webp",
    alt: "Open kitchen with white cabinets, a granite island, and a polished marble-look tile floor.",
  },
  {
    tag: "Decks & patios",
    title: "Composite Deck With Landscaped Steps",
    description:
      "A composite deck with a wide stair and mixed railing, set into new planting beds and stepping stones.",
    image: "/images/projects/deck-landscaped-steps.webp",
    alt: "Composite deck with a wide stair, white and black railing, and landscaped beds.",
  },
  {
    tag: "Decks & patios",
    title: "Outdoor Kitchen On A Paver Patio",
    description:
      "A built-in grill and granite counter on a paver patio, tied into the back of the house.",
    image: "/images/projects/outdoor-kitchen-patio.webp",
    alt: "Outdoor kitchen with a built-in grill and granite counter on a paver patio beside a brick house.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We walk the house with you and talk through goals, budget, and timeline. That includes what should be preserved, not only what gets replaced.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "Blueprint prep, engineering checks, and Belleville and DCA permitting, all planned around the structure that's already standing.",
  },
  {
    step: "03",
    title: "Construction",
    description:
      "Site work, framing, plumbing, electrical, and finish carpentry. Same quality controls on a powder room as on a full gut.",
  },
  {
    step: "04",
    title: "Final Walkthrough",
    description:
      "A room-by-room inspection with you, every permit and certification handed over, and the keys back in your hands.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "MV Custom Builders renovated our home in Belleville from the framing up. Their attention to structural integrity and finish work is unmatched.",
    name: "Robert & Maria S.",
    location: "Belleville, NJ",
  },
  {
    quote:
      "Our master bedroom addition and kitchen remodel finished right on budget. Communication through the whole design phase was flawless.",
    name: "Jason K.",
    location: "Montclair, NJ",
  },
  {
    quote:
      "Very professional crew. They handled framing and insulation to a genuinely high standard. True craftsmen who take pride in the work.",
    name: "Daniel L.",
    location: "Clifton, NJ",
  },
];

const CREDENTIALS = [
  {
    icon: PatchCheckFill,
    logo: CREDENTIAL_LOGOS.dca,
    title: "DCA Licensed",
    description:
      "Registered with the NJ Division of Consumer Affairs for residential building work.",
  },
  {
    icon: ShieldCheck,
    logo: CREDENTIAL_LOGOS.sbe,
    title: "SBE Approved",
    description:
      "Certified Small Business Enterprise under New Jersey's state program.",
  },
  {
    icon: ConeStriped,
    logo: CREDENTIAL_LOGOS.osha,
    title: "OSHA Certified",
    description:
      "Site safety protocols followed on every job, on the small ones too.",
  },
  {
    icon: FileEarmarkCheck,
    logo: null,
    title: "Insured & Bonded",
    description:
      "Full structural liability coverage, so a problem on site stays our problem.",
  },
];

const COVERAGE = [
  {
    region: "North Jersey",
    towns:
      "Clifton, Montclair, Nutley, Wayne, Paramus, Cedar Grove, Rutherford, Fair Lawn, plus more!",
  },
  {
    region: "Central Jersey",
    towns:
      "Edison, Woodbridge, Union, Elizabeth, Middletown, Brunswick, Princeton, Morristown, Summit",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do you handle the whole renovation, or just parts of it?",
    answer:
      "We run the entire job ourselves: permitting, framing, electrical and plumbing rough-in, and finish work, coordinated by one team instead of a chain of subcontractors you have to manage yourself.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Yes. We hold NJ DCA license #13VH12948300, SBE certification #SBE202409, and current OSHA and liability coverage. Full certification details are on our Certifications page.",
  },
  {
    question: "What areas do you work in?",
    answer:
      "North and Central Jersey, in towns including Clifton, Montclair, Nutley, Wayne, Paramus, Cedar Grove, Rutherford, and Fair Lawn. If you're not sure we cover your address, ask when you request a quote.",
  },
  {
    question: "How long does a renovation take?",
    answer:
      "It depends on the scope: a bathroom runs weeks, a whole-home renovation runs months. We give you a real timeline after the walkthrough, before you sign anything, not a guess up front.",
  },
  {
    question: "Do you take on commercial work too?",
    answer:
      "Yes. Alongside homes, we've built out salons, cafés, and retail suites, taking them from bare walls and an open ceiling to a finished space ready to open.",
  },
  {
    question: "Do I need to hire an architect myself?",
    answer:
      "Not usually. For most residential work we handle plans and permitting in-house. If a project needs a licensed architect or engineer, we coordinate that as part of the job.",
  },
  {
    question: "What's included in the price you give me?",
    answer:
      "A written scope covering materials, labor, and permitting for what we discussed at the walkthrough. Anything outside that scope, like a problem found once a wall's opened up, gets flagged and priced before we do it, not added to the bill after.",
  },
];

export default function HomePage() {
  return (
    <>
      <ScrollRevealInit />

      {/* HERO */}
      <section
        id="home"
        className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-mvcb-black md:min-h-[94svh]"
      >
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div
            data-parallax
            data-parallax-strength="10"
            className="absolute -inset-y-[14%] inset-x-0"
          >
            <Image
              src="/images/under-construction-hero.webp"
              alt=""
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-mvcb-black via-mvcb-black/75 to-mvcb-black/40" />
        </div>

        <div className={`relative w-full ${CONTAINER} pt-32 pb-0 md:pt-40`}>
          <Eyebrow tone="dark">Serving NJ - Since 2022</Eyebrow>
          <h1
            data-reveal="text"
            className="mt-6 max-w-4xl text-4xl leading-[0.95] font-extrabold tracking-[-0.03em] text-white uppercase sm:text-6xl md:text-7xl"
          >
            Exceptional Renovations,
            <br />
            Quality That Lasts.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-neutral-300 md:text-lg">
            We specialize in interior and exterior renovations. No project is too
            big or too small.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Action href="/contact" size="lg" withArrow>
              Start your project
            </Action>
            <Action
              href="/portfolio"
              variant="secondary"
              size="lg"
              tone="dark"
              withArrow
            >
              See the work
            </Action>
          </div>

          <ul
            data-reveal="children"
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3"
          >
            {TRUST_BADGES.map((label) => (
              <li
                key={label}
                className="text-xs font-bold tracking-[0.1em] text-white/70 uppercase"
              >
                {label}
              </li>
            ))}
          </ul>

          {/* numbered highlights, sitting on the photo like the reference */}
          <ul
            data-reveal="children"
            className="mt-14 grid grid-cols-1 border-t border-white/15 sm:grid-cols-3"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <li
                key={item.step}
                className="border-b border-white/15 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
              >
                <span className="text-sm font-bold tabular-nums text-white/50">
                  {item.step}
                </span>
                <p className="mt-2 text-lg font-extrabold tracking-[-0.02em] text-white uppercase">
                  {item.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-16 md:h-20" />
      </section>

      {/* WORD DIVIDER — the outline of the word draws itself as you scroll past */}
      {/* edge to edge, and flush to the hero above it */}
      <div className="pb-16 md:pb-24">
        <svg
          role="img"
          aria-label="Renovated."
          viewBox="0 0 1700 300"
          preserveAspectRatio="none"
          className="h-[18vw] w-full cursor-default select-none"
        >
          <text
            data-draw
            x="0"
            y="240"
            textLength="1700"
            lengthAdjust="spacingAndGlyphs"
            fill="none"
            stroke="color-mix(in srgb, var(--mvcb-line) 90%, black 10%)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className="font-sans text-[280px] font-extrabold uppercase"
          >
            Renovated.
          </text>
        </svg>
      </div>

      {/* STATS */}
      <Section id="about">
        <StatCounters />
      </Section>

      {/* WHY US / CREDENTIALS */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="licensed. insured. checkable."
            title="A contractor you can verify before you hire"
            intro="Every licence and certification below is registered in our name and can be looked up. Ask us for the numbers and we'll send them."
          />

          <div className="flex flex-col">
            {CREDENTIALS.map(({ icon: Icon, logo, title, description }) => (
              <div
                key={title}
                data-reveal="mask"
                className="flex h-full gap-6 border border-mvcb-line border-b-0 p-6 last:border-b md:p-8"
              >
                {logo ? (
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-mvcb-line bg-background p-1.5">
                    <Image
                      src={logo}
                      alt=""
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : (
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center bg-mvcb-orange">
                    <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                  </span>
                )}
                <div>
                  <h3 className="text-base font-extrabold tracking-[-0.01em] text-mvcb-black uppercase">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SERVICES — numbered rows */}
      <Section id="services">
        <SectionHeading
          eyebrow="from walkthrough to final coat"
          title="What we build"
          intro="The six jobs we get called for most, inside the house and out."
        />

        <ul data-reveal="children" className={CONTENT_GAP}>
          {SERVICES.map((service) => (
            <li key={service.step}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-4 bg-mvcb-cream p-6 transition-colors hover:bg-mvcb-black md:flex-row md:items-center md:gap-10 md:p-8"
              >
                <span className="text-sm font-bold tabular-nums text-mvcb-orange md:w-12">
                  {service.step}
                </span>
                <h3 className="text-xl font-extrabold tracking-[-0.02em] text-mvcb-black uppercase transition-colors group-hover:text-white md:w-80 md:shrink-0 md:text-2xl">
                  {service.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-neutral-300">
                  {service.description}
                </p>
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center border border-mvcb-black/20 text-mvcb-black transition-colors group-hover:border-mvcb-orange group-hover:bg-mvcb-orange group-hover:text-white"
                >
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* PORTFOLIO */}
      <Section id="portfolio">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="proof in every project"
            title="Case studies of work we've finished"
            intro="Renovations, build-outs, and new construction across North and Central Jersey. Photos are ours, not stock."
          />
          <div data-reveal className="shrink-0">
            <Action href="/portfolio" variant="secondary" withArrow>
              All projects
            </Action>
          </div>
        </div>

        <div data-reveal="mask" className={CONTENT_GAP}>
          <ProjectCarousel items={PORTFOLIO_PROJECTS} />
        </div>
      </Section>

      {/* PROCESS */}
      <Section>
        <SectionHeading
          eyebrow="the same order, every job"
          title="How a job runs"
          intro="Four stages. You always know which one you're in."
        />

        <ol
          className={`${CONTENT_GAP} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`}
        >
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              data-reveal="mask"
              className="flex h-full flex-col border border-mvcb-line p-6 md:p-8 lg:border-r-0 lg:last:border-r"
            >
              <span className="text-2xl font-extrabold tabular-nums text-mvcb-orange">
                {item.step}
              </span>
              <h3 className="mt-6 text-lg font-extrabold tracking-[-0.02em] text-mvcb-black uppercase">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* TESTIMONIALS */}
      <Section id="testimonials">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="in their words"
            title="What owners tell us"
            intro="Three of the people whose houses we've worked on."
          />
          <div data-reveal className="shrink-0">
            <Action
              href="https://www.google.com/search?q=MV+Custom+Builders+Belleville+NJ+reviews"
              variant="secondary"
              withArrow
            >
              All reviews
            </Action>
          </div>
        </div>

        <div data-reveal="mask" className={CONTENT_GAP}>
          <TestimonialCarousel items={TESTIMONIALS} />
        </div>
      </Section>

      {/* COVERAGE */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="North & Central Jersey"
            title="Where we work"
            intro="We're licensed for residential and commercial renovation across these New Jersey municipalities."
          />

          <div className="flex flex-col gap-8">
            {COVERAGE.map((area) => (
              <div key={area.region} data-reveal>
                <h3 className="text-lg font-extrabold tracking-[-0.02em] text-mvcb-black uppercase">
                  {area.region}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {area.towns}
                </p>
              </div>
            ))}

            <div
              data-reveal
              className="flex items-center gap-3 bg-mvcb-cream p-6 text-sm font-bold tracking-[0.05em] text-mvcb-black uppercase"
            >
              <GeoAlt
                className="h-4 w-4 shrink-0 text-mvcb-orange"
                aria-hidden="true"
              />
              31 Bridge St, Belleville, NJ 07109
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="what people usually ask us"
            title="Common Questions"
            intro="Answers to what most homeowners want to know before the first walkthrough. Call or send a message if yours isn't here."
          />
          <div data-reveal>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section id="contact" tone="navy">
        <div
          data-reveal
          className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 className="max-w-md text-3xl leading-[1.02] font-extrabold tracking-[-0.02em] text-white uppercase md:text-5xl">
              Tell us what the house needs
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-300">
              Walk us through the project and we&rsquo;ll come back with scope,
              a realistic timeline, and a price.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Action href="/contact" size="lg" withArrow>
              Get a free quote
            </Action>
            <Action
              href="tel:+19735550147"
              variant="ghost"
              size="lg"
              tone="dark"
            >
              (973) 555-0147
            </Action>
          </div>
        </div>
      </Section>
    </>
  );
}
