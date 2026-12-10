import Image from "next/image";
import { ShieldFillCheck } from "react-bootstrap-icons";

import Action from "@/components/ui/action";
import ScrollRevealInit from "@/components/ui/scroll-reveal-init";
import { CREDENTIAL_LOGOS } from "@/lib/credential-logos";

const CERTIFICATIONS = [
  {
    logo: CREDENTIAL_LOGOS.dca,
    title: "DCA Licensed",
    issuingBody: "NJ Division of Consumer Affairs",
    idLabel: "REG #13VH12948300",
    description:
      "Registered with the NJ Division of Consumer Affairs for residential building work.",
  },
  {
    logo: CREDENTIAL_LOGOS.sbe,
    title: "SBE Approved",
    issuingBody: "NJ Small Business Enterprise Program",
    idLabel: "CERT #SBE202409",
    description:
      "Certified Small Business Enterprise under New Jersey's state program.",
  },
  {
    logo: CREDENTIAL_LOGOS.osha,
    title: "OSHA Certified",
    issuingBody: "Occupational Safety and Health Administration",
    idLabel: "OSHA CERTIFIED",
    description:
      "We follow OSHA site safety rules on every job, small ones included.",
  },
  {
    // Licensed & Insured has no badge file yet — ShieldFillCheck stands in
    // until a real insurance/bonding badge is available.
    logo: null,
    title: "Insured & Bonded",
    issuingBody: "General Liability & Workers' Compensation Insurance",
    idLabel: "POLICY ACTIVE",
    description:
      "Liability coverage on every job, so a problem on site stays our problem, not yours.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <ScrollRevealInit />

      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-mvcb-black">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/projects/garage-build.webp"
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
            Certifications &amp; Licenses
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
            The registrations and certifications we hold, with the numbers where
            there are numbers, so you can look them up yourself.
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS LIST */}
      <section className="py-10 md:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 sm:px-8">
          {CERTIFICATIONS.map(
            ({ logo, title, issuingBody, idLabel, description }) => (
              <div
                key={title}
                data-reveal
                className="flex flex-col gap-6  border border-mvcb-line bg-background p-8 sm:flex-row sm:items-start"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center  border border-mvcb-line bg-background p-2">
                  {logo ? (
                    <Image
                      src={logo}
                      alt=""
                      width={64}
                      height={64}
                      className="h-full w-full object-contain grayscale"
                    />
                  ) : (
                    <ShieldFillCheck
                      className="h-7 w-7 text-mvcb-orange"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-extrabold tracking-[-0.02em] text-mvcb-black uppercase">
                        {title}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Issued by:{" "}
                        <span className="font-semibold text-mvcb-black">
                          {issuingBody}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="border border-mvcb-line bg-background px-3 py-1 text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase">
                        {idLabel}
                      </span>
                      <span className="flex items-center gap-1.5  border border-emerald-600/30 bg-emerald-600/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-700 uppercase">
                        <span className="h-1.5 w-1.5  bg-emerald-600" />
                        Active
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            ),
          )}
        </div>
      </section>

      {/* TRUST STATEMENT */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col gap-6 bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-3xl">
            Safety On Site
          </h2>
          <p className="text-base leading-relaxed text-neutral-400">
            Everyone on our crew is trained in site safety before they start on
            a job. Structural repair or full renovation, the work follows code.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-5xl">
            Work With a Licensed, Insured Team
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
            Before you hire anyone, check that they&apos;re registered to do the
            work. Ask us for our numbers and we&apos;ll send them.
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
