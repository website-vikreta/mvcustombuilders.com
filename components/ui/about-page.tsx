import {
  PatchCheckFill,
  Calendar,
  FileEarmarkCheck,
  Hammer,
  ConeStriped,
  ChatSquareText,
  ShieldCheck,
} from "react-bootstrap-icons";
import Image from "next/image";

import Action from "@/components/ui/action";
import ScrollRevealInit from "@/components/ui/scroll-reveal-init";
import StatCounters from "@/components/ui/stat-counters";
import { CREDENTIAL_LOGOS } from "@/lib/credential-logos";

const CREDENTIALS = [
  {
    icon: PatchCheckFill,
    logo: CREDENTIAL_LOGOS.dca,
    title: "DCA Licensed Renovation Contractor",
    description:
      "Registered with the NJ Division of Consumer Affairs for residential work.",
  },
  {
    icon: ShieldCheck,
    logo: CREDENTIAL_LOGOS.sbe,
    title: "SBE Approved Contractor",
    description:
      "Certified as a Small Business Enterprise under New Jersey's state program.",
  },
  {
    icon: ConeStriped,
    logo: CREDENTIAL_LOGOS.osha,
    title: "OSHA Certified Operations",
    description:
      "We follow OSHA site safety rules on every job, small ones included.",
  },
  {
    icon: FileEarmarkCheck,
    logo: null,
    title: "Licensed & Insured Coverage",
    description:
      "Liability coverage on every job, so a problem on site stays our problem.",
  },
];

const WHY_US = [
  {
    icon: Hammer,
    title: "Quality Craftsmanship",
    description:
      "Foundation repair, framing, and finish carpentry all get the same care. We don't rush one stage to get to the next.",
  },
  {
    icon: ChatSquareText,
    title: "Direct Communication",
    description:
      "You'll know your timeline, your budget, and who to call, without chasing anyone down.",
  },
  {
    icon: Calendar,
    title: "On-Time Delivery",
    description:
      "You get a real timeline after the walkthrough, and we plan the work in stages so it doesn't slip month to month.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description:
      "State registration and liability insurance on every job. Ask for the numbers and we'll send them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <ScrollRevealInit />

      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-mvcb-black">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/under-construction-hero.webp"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-mvcb-black/70" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col px-8 py-20 sm:px-12 lg:px-16 md:py-28">
          <h1 className="text-4xl font-extrabold tracking-[-0.02em] uppercase text-white sm:text-5xl md:text-6xl">
            About MV Custom Builders
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
            We&apos;ve done interior and exterior renovations for homes and
            businesses across North &amp; Central Jersey since 2022.
          </p>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-10 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 sm:px-8 lg:flex-row lg:items-center lg:gap-16">
          <div
            data-reveal="mask"
            className="relative aspect-[4/3] w-full overflow-hidden lg:w-1/2"
          >
            <Image
              src="/images/projects/kitchen-demo-in-progress.webp"
              alt="Our crew at work in a kitchen taken down to the studs."
              fill
              quality={90}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div data-reveal className="flex flex-col lg:w-1/2">
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-mvcb-black md:text-5xl">
              How We Started
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              MV Custom Builders LLC started on April 14, 2022. The plan was
              simple: get the structural work right and leave clean finishes,
              on every job in North and Central Jersey.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We take on foundations, framing, kitchens, baths, and commercial
              build-outs, large jobs and small ones. The same crew stays on the
              job from the first walkthrough to the final coat of paint.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-mvcb-line bg-background">
        <StatCounters />
      </section>

      {/* CREDENTIALS */}
      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-6xl px-8 sm:px-12 lg:px-16">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-mvcb-black md:text-5xl">
              Licensed, Certified &amp; Insured
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every registration below is in our name and can be looked up.
              Ask for the numbers and we&apos;ll send them.
            </p>
          </div>

          <div className="mt-12 grid md:mt-16 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map(({ icon: Icon, logo, title, description }) => (
              <div
                key={title}
                data-reveal
                className="border border-mvcb-line p-6"
              >
                {logo ? (
                  <span className="relative block h-8 w-24">
                    <Image
                      src={logo}
                      alt=""
                      fill
                      className="object-contain object-left"
                    />
                  </span>
                ) : (
                  <Icon className="h-6 w-6 text-mvcb-orange" aria-hidden="true" />
                )}
                <h3 className="mt-3 text-base font-extrabold tracking-[-0.02em] text-mvcb-black uppercase">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-6xl px-8 sm:px-12 lg:px-16">
          <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-mvcb-black md:text-5xl">
              Why People Hire Us
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              A design plan only works if it fits what&apos;s actually behind
              the walls. We check that first.
            </p>
          </div>

          <div className="mt-12 grid md:mt-16 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map(({ icon: Icon, title, description }) => (
              <div key={title} data-reveal>
                <div className="flex h-10 w-10 items-center justify-center border border-mvcb-line">
                  <Icon
                    className="h-5 w-5 text-mvcb-orange"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-mvcb-black uppercase">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-5xl">
            Tell Us About the Project
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
            Tell us about your home and what needs fixing. We&apos;ll walk the
            property and give you a straight answer on scope and cost.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Action href="/contact" size="lg" withArrow>
              Contact us
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
