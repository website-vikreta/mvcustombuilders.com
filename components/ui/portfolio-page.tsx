"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Images,
  Search,
  X,
} from "react-bootstrap-icons";

import Action from "@/components/ui/action";
import BeforeAfterSlider from "@/components/ui/before-after-slider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import ScrollRevealInit from "@/components/ui/scroll-reveal-init";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
  "All",
  "Kitchens & Baths",
  "Structural",
  "Interior",
  "Exterior",
] as const;

const SORTS = {
  featured: "Featured",
  "name-asc": "Name (A–Z)",
  "name-desc": "Name (Z–A)",
  category: "Category",
} as const;

type Photo = { src: string; alt: string; width: number; height: number };

type Project = {
  title: string;
  category: Exclude<(typeof CATEGORIES)[number], "All">;
  tag: string;
  description: string;
  /** Single-state photo project: opens a full-size photo viewer. */
  photos?: readonly Photo[];
  /** Before/after project: opens the drag-to-compare slider. */
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
};

// Order matters: "Featured" sort keeps this order, so kitchens and baths lead
// (the client's residential focus), then the rest of the residential work.
const PROJECTS: readonly Project[] = [
  {
    title: "White Kitchen With Quartz Island",
    category: "Kitchens & Baths",
    tag: "Kitchen Remodel",
    description:
      "White cabinetry to the ceiling, a farmhouse sink, a professional range under a custom hood, and a large quartz island on dark wood flooring.",
    photos: [
      {
        src: "/images/projects/kitchen-island-hood.webp",
        alt: "Renovated white kitchen with a quartz island, farmhouse sink, and custom range hood.",
        width: 828,
        height: 622,
      },
    ],
  },
  {
    title: "Open Kitchen With Granite Island",
    category: "Kitchens & Baths",
    tag: "Kitchen Remodel",
    description:
      "White high-gloss cabinets, integrated appliances, a granite-topped island, and polished marble-look tile running through the room.",
    photos: [
      {
        src: "/images/projects/kitchen-granite-island.webp",
        alt: "White kitchen with an integrated refrigerator and a granite-topped island.",
        width: 828,
        height: 612,
      },
      {
        src: "/images/projects/kitchen-marble-floor.webp",
        alt: "Open kitchen with white cabinets, a granite island, and a polished marble-look tile floor.",
        width: 778,
        height: 926,
      },
    ],
  },
  {
    title: "Marble-Look Bath With Tub",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "Large-format polished tile from floor to ceiling, a recessed shower niche with mosaic accent, crown molding, and a white quartz vanity.",
    photos: [
      {
        src: "/images/projects/bath-marble-tub.webp",
        alt: "Bathroom with polished marble-look tile walls, a tiled niche, a tub, and a white vanity.",
        width: 1800,
        height: 2400,
      },
      {
        src: "/images/projects/bath-marble-vanity.webp",
        alt: "The same bathroom from the vanity side, showing the quartz top, tub, and tiled niche.",
        width: 1800,
        height: 2400,
      },
    ],
  },
  {
    title: "Lit-Mirror Bath, Tan Porcelain Tile",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "Porcelain tile on the walls and floor, a built-in shower seat, an LED mirror, and a white vanity with deep drawers under a window.",
    photos: [
      {
        src: "/images/projects/bath-lit-mirror-tan.webp",
        alt: "Bathroom with a white vanity, backlit mirror, window, and a tiled walk-in shower with a seat.",
        width: 2360,
        height: 2400,
      },
    ],
  },
  {
    title: "Bath With Blue Stone-Look Wall",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "A deep blue stone-look tile wall in the shower against warm gray porcelain, with a wide LED mirror over a white vanity.",
    photos: [
      {
        src: "/images/projects/bath-blue-tile-wall.webp",
        alt: "Bathroom with a blue stone-look tile shower wall, a wide backlit mirror, and a white vanity.",
        width: 1800,
        height: 2400,
      },
    ],
  },
  {
    title: "Walk-In Shower & Long Vanity",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "A frameless walk-in shower with a handheld and rain head, a recessed niche, a shower seat, and a long stone-topped vanity under two lit mirrors.",
    photos: [
      {
        src: "/images/projects/bath-led-vanity.webp",
        alt: "Long bathroom vanity with a stone top under two backlit mirrors, beside a walk-in shower.",
        width: 828,
        height: 616,
      },
      {
        src: "/images/projects/bath-walk-in-shower.webp",
        alt: "Walk-in shower with a window, built-in seat, and a recessed lit niche.",
        width: 828,
        height: 612,
      },
    ],
  },
  {
    title: "Gray Marble-Look Walk-In Shower",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "Dark marble-look wall tile, a pebble shower floor, a recessed niche, and a rain shower head with a window for daylight.",
    photos: [
      {
        src: "/images/projects/shower-gray-tile.webp",
        alt: "Walk-in shower with gray marble-look tile, a pebble floor, a niche, and a rain shower head.",
        width: 1206,
        height: 1561,
      },
    ],
  },
  {
    title: "Corner Soaking Tub Bath",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "A corner jetted tub with a mosaic-tile apron, white tile walls, and a bright window over dark textured floor tile.",
    photos: [
      {
        src: "/images/projects/bath-corner-tub.webp",
        alt: "Bathroom with a corner jetted tub, mosaic-tile apron, and dark textured floor tile.",
        width: 828,
        height: 1073,
      },
    ],
  },
  {
    title: "Powder Room Vanity With Sconces",
    category: "Kitchens & Baths",
    tag: "Bathroom Renovation",
    description:
      "A carved white vanity with a stone top, a framed mirror flanked by wall sconces, and a mosaic tile border across gray walls.",
    photos: [
      {
        src: "/images/projects/bath-vanity-sconces.webp",
        alt: "White carved vanity with a framed mirror, two wall sconces, and a mosaic tile border.",
        width: 828,
        height: 1095,
      },
    ],
  },
  {
    title: "Front Steps & Railing Rebuild",
    category: "Exterior",
    tag: "Entry Stairs & Siding",
    description:
      "New concrete-and-wood front steps under construction, finished with stone-veneer risers, white railing, and refreshed siding.",
    beforeSrc: "/images/projects/front-steps-during.webp",
    afterSrc: "/images/projects/front-steps-after.webp",
    beforeAlt:
      "House front with the new steps still under construction, framing and a yellow string line in the yard.",
    afterAlt:
      "The same house with finished stone-veneer steps, a white railing, and a new walkway.",
  },
  {
    title: "Composite Deck With Gazebo",
    category: "Exterior",
    tag: "Decks & Patios",
    description:
      "A long composite deck running the length of the yard, ending at a covered gazebo with built-in planters along the fence.",
    photos: [
      {
        src: "/images/projects/deck-gazebo.webp",
        alt: "Long composite deck leading to a gazebo, with planters along the fence.",
        width: 1206,
        height: 1552,
      },
    ],
  },
  {
    title: "Deck With Landscaped Steps",
    category: "Exterior",
    tag: "Decks & Patios",
    description:
      "A raised composite deck with wide steps, a mixed white and black railing, and stepping-stone planting beds below.",
    photos: [
      {
        src: "/images/projects/deck-landscaped-steps.webp",
        alt: "Raised composite deck with wide steps, mixed railing, and landscaped beds.",
        width: 1206,
        height: 914,
      },
    ],
  },
  {
    title: "Deck & Ramp With White Railing",
    category: "Exterior",
    tag: "Decks & Patios",
    description:
      "Composite decking with a gently sloped ramp and white railing, built to meet the house's front entry.",
    photos: [
      {
        src: "/images/projects/deck-white-railing.webp",
        alt: "Composite deck and ramp with white railing in front of a neighborhood street.",
        width: 1206,
        height: 1571,
      },
    ],
  },
  {
    title: "Paver Patio With Curved Border",
    category: "Exterior",
    tag: "Patios",
    description:
      "A pattern-laid paver patio with a dark curved border, set against the back of the house.",
    photos: [
      {
        src: "/images/projects/paver-patio-lamp.webp",
        alt: "Paver patio with a curved dark border beside a gray-sided house and a lamp post.",
        width: 1206,
        height: 878,
      },
    ],
  },
  {
    title: "Outdoor Kitchen On A Paver Patio",
    category: "Exterior",
    tag: "Outdoor Living",
    description:
      "A built-in grill and granite counter on a paver patio, with a white fence closing in the yard.",
    photos: [
      {
        src: "/images/projects/outdoor-kitchen-patio.webp",
        alt: "Outdoor kitchen with a built-in grill and granite counter on a paver patio.",
        width: 828,
        height: 649,
      },
    ],
  },
  {
    title: "Covered Porch With Slate Tile",
    category: "Exterior",
    tag: "Porch & Hardscape",
    description:
      "Large-format slate-look tile under a covered porch, with a brick knee wall and stucco columns.",
    photos: [
      {
        src: "/images/projects/porch-slate-tile.webp",
        alt: "Covered porch with large-format slate-look tile, a brick wall, and stucco columns.",
        width: 828,
        height: 1098,
      },
    ],
  },
  {
    title: "Timber-Frame Porch Entry",
    category: "Exterior",
    tag: "Porches & Entries",
    description:
      "A cedar timber-frame gable over a new composite landing and steps, framing the front door.",
    photos: [
      {
        src: "/images/projects/timber-porch-entry.webp",
        alt: "Timber-frame gabled porch over a wood front door with composite steps.",
        width: 1206,
        height: 1545,
      },
    ],
  },
  {
    title: "Polished Tile Room With Feature Wall",
    category: "Interior",
    tag: "Tile & Finishes",
    description:
      "Large-format polished porcelain underfoot and a full-height stone-pattern feature wall under a recessed ceiling.",
    photos: [
      {
        src: "/images/projects/tile-feature-wall.webp",
        alt: "Room with large-format polished floor tile and a stone-pattern feature wall.",
        width: 828,
        height: 1078,
      },
    ],
  },
  {
    title: "Patterned-Tile Restroom",
    category: "Interior",
    tag: "Commercial Restroom",
    description:
      "A black-and-white patterned cement-look tile floor, dark stall partitions, and deep green walls.",
    photos: [
      {
        src: "/images/projects/restroom-patterned-tile.webp",
        alt: "Restroom with a black-and-white patterned tile floor, dark stalls, and green walls.",
        width: 1206,
        height: 1483,
      },
    ],
  },
  {
    title: "Full-Service Salon Build-Out",
    category: "Interior",
    tag: "Commercial Interior Build-Out",
    description:
      "A raw white-box suite with an open ceiling, taped drywall, and no power at the stations, built out into a working salon: finished ceiling with a curved soffit, backlit arched mirrors, wired and plumbed styling stations, and plank flooring wall to wall.",
    beforeSrc: "/images/portfolio/before-after/salon-before.webp",
    afterSrc: "/images/portfolio/before-after/salon-after.webp",
    beforeAlt:
      "Empty commercial suite with exposed ceiling, bare drywall, and a concrete slab before build-out.",
    afterAlt:
      "Finished salon with backlit arched mirrors, styling stations, and plank flooring.",
  },
  {
    title: "Café Dining Room Build-Out",
    category: "Interior",
    tag: "Restaurant & Café Build-Out",
    description:
      "Exposed spiral duct, patched block walls, and a dusty slab turned into a finished dining room: a service window into the kitchen, patterned cement tile, textured dark walls, and a lit sign above the seating.",
    beforeSrc: "/images/portfolio/before-after/cafe-before.webp",
    afterSrc: "/images/portfolio/before-after/cafe-after.webp",
    beforeAlt:
      "Gutted commercial space with exposed ductwork and unfinished walls before the café build-out.",
    afterAlt:
      "Finished café dining room with patterned tile floor, wood tables, and a lit sign on the wall.",
  },
  {
    title: "Pool Deck & Rear Patio",
    category: "Exterior",
    tag: "Outdoor Living",
    description:
      "A poured pool shell sitting in graded dirt, finished into a full rear yard: stone decking around the pool and spa, a covered loggia off the house, planting beds, and low-voltage lighting.",
    beforeSrc: "/images/portfolio/before-after/pool-patio-before.webp",
    afterSrc: "/images/portfolio/before-after/pool-patio-after.webp",
    beforeAlt:
      "Backyard with an unfinished concrete pool shell and bare graded soil behind a white house.",
    afterAlt:
      "Finished pool, stone patio, and covered loggia lit at dusk behind the same house.",
  },
  {
    title: "Two-Story Home, Framing To Finish",
    category: "Structural",
    tag: "Framing & Exterior",
    description:
      "Caught at the halfway mark with the frame sheathed and scaffold still up, then closed in: insulated siding, black-trimmed windows, a standing-seam porch roof on timber posts, and final grading and lawn.",
    beforeSrc: "/images/portfolio/before-after/new-build-before.webp",
    afterSrc: "/images/portfolio/before-after/new-build-after.webp",
    beforeAlt:
      "Two-story house sheathed in OSB with scaffolding and lumber stacked in the yard.",
    afterAlt:
      "The same house finished in gray siding with a timber-post porch and a new lawn.",
  },
  {
    title: "Side Entry Stair Rebuild",
    category: "Exterior",
    tag: "Entry Stairs & Siding",
    description:
      "Siding opened back to the house wrap and a worn concrete stoop at the side door, rebuilt as a pressure-treated stair and landing with a vinyl rail, a new door, and siding closed back over the original stone foundation.",
    beforeSrc: "/images/portfolio/before-after/side-entry-before.webp",
    afterSrc: "/images/portfolio/before-after/side-entry-after.webp",
    beforeAlt:
      "Side entry with siding stripped to the house wrap and a cracked concrete stoop.",
    afterAlt:
      "The same side entry with a new wood stair, white vinyl railing, and the siding closed back up.",
  },
  {
    title: "Front Porch & Paver Walkway",
    category: "Exterior",
    tag: "Porch & Hardscape",
    description:
      "Temporary posts, a bare foundation wall, and dirt where the yard should be, finished into a railed porch with columns and a lattice skirt, a wood stair, and a paver walk run out to the drive.",
    beforeSrc: "/images/portfolio/before-after/front-porch-before.webp",
    afterSrc: "/images/portfolio/before-after/front-porch-after.webp",
    beforeAlt:
      "Front porch under construction with temporary posts, exposed foundation, and bare soil.",
    afterAlt:
      "Finished front porch with white columns, railing, lattice skirt, and a paver walkway.",
  },
  {
    title: "Second-Story Addition & Re-Side",
    category: "Structural",
    tag: "Additions",
    description:
      "A cape framed out for a full second story on one wing, then wrapped and sided in deep navy with white trim, with the new roofline carried across the original so the addition reads as part of the house.",
    beforeSrc: "/images/portfolio/before-after/addition-before.webp",
    afterSrc: "/images/portfolio/before-after/addition-after.webp",
    beforeAlt:
      "House wrapped in building paper mid-addition, with scaffolding and lumber on site.",
    afterAlt:
      "The same house finished in navy siding with white trim and the addition blended into the roofline.",
  },
];

export default function PortfolioPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = PROJECTS.filter((project) => {
    const matchesCategory = category === "All" || project.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.tag.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name-asc") return a.title.localeCompare(b.title);
    if (sort === "name-desc") return b.title.localeCompare(a.title);
    if (sort === "category") return a.category.localeCompare(b.category);
    return 0;
  });

  // Isotope-style dynamic layout: every time the visible/ordered set changes,
  // the grid re-renders in its new DOM order (CSS Grid reflows for free) and
  // this replays a staggered fade + lift over the current cells so the
  // filter/sort feels like one motion instead of a hard cut.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    gsap.fromTo(
      grid.children,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.05,
        overwrite: true,
      },
    );
  }, [query, category, sort]);

  return (
    <>
      <ScrollRevealInit />

      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-mvcb-black">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/portfolio/before-after/pool-patio-after.webp"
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
            See The Transformation
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300">
            Kitchens and bathrooms first, then decks, patios, porches, and the
            structural and commercial jobs behind them. Open any project for
            full-size photos, or drag across a before-and-after to compare.
          </p>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="py-10 md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col px-6 sm:px-8">
          {/* FILTER BAR */}
          <div
            data-reveal
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className="h-11 pl-9"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-mvcb-black"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <Action
                  key={cat}
                  type="button"
                  size="sm"
                  variant={cat === category ? "primary" : "secondary"}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </Action>
              ))}

              <Select
                value={sort}
                onValueChange={(value) => setSort(value as keyof typeof SORTS)}
              >
                <SelectTrigger
                  size="sm"
                  aria-label="Sort projects"
                  className="h-10 w-auto min-w-36"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SORTS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* GRID */}
          {sorted.length > 0 ? (
            <div
              ref={gridRef}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {sorted.map((project) => {
                const isCompare = Boolean(project.beforeSrc);
                const cover = isCompare
                  ? { src: project.afterSrc!, alt: project.afterAlt! }
                  : project.photos![0];
                return (
                  <Dialog key={project.title}>
                    <DialogTrigger className="group flex flex-col overflow-hidden border border-mvcb-line bg-background transition-colors hover:border-mvcb-black">
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          quality={90}
                          sizes="(min-width: 1152px) 368px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-mvcb-black/0 opacity-0 transition-all duration-200 group-hover:bg-mvcb-black/50 group-hover:opacity-100">
                          <span className="flex items-center gap-2 border border-white px-4 py-2 text-xs font-bold tracking-[0.1em] text-white uppercase">
                            {isCompare ? (
                              <ArrowLeftRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Images
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                            {isCompare ? "Compare" : "View photos"}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-6">
                        <span className="text-xs font-bold tracking-[0.1em] text-mvcb-orange uppercase">
                          {project.category}
                        </span>
                        <h2 className="text-lg font-extrabold tracking-[-0.02em] uppercase text-mvcb-black">
                          {project.title}
                        </h2>
                        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-mvcb-black uppercase">
                          {isCompare ? "View before & after" : "View photos"}
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </DialogTrigger>

                    <DialogContent className="max-h-[92svh] max-w-3xl gap-0 overflow-y-auto p-0">
                      <div className="p-6 pr-14 pb-4 sm:p-8 sm:pr-16 sm:pb-4">
                        <DialogTitle>{project.title}</DialogTitle>
                        <DialogDescription className="mt-1">
                          {project.tag}
                        </DialogDescription>
                      </div>
                      {isCompare ? (
                        <BeforeAfterSlider
                          beforeSrc={project.beforeSrc!}
                          afterSrc={project.afterSrc!}
                          beforeAlt={project.beforeAlt!}
                          afterAlt={project.afterAlt!}
                        />
                      ) : (
                        <div className="flex flex-col gap-1">
                          {project.photos!.map((photo) => (
                            <Image
                              key={photo.src}
                              src={photo.src}
                              alt={photo.alt}
                              width={photo.width}
                              height={photo.height}
                              quality={90}
                              sizes="(min-width: 768px) 768px, 100vw"
                              className="h-auto w-full"
                            />
                          ))}
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                );
              })}
            </div>
          ) : (
            <p
              data-reveal
              className="mt-10 border border-mvcb-line bg-mvcb-sand px-6 py-10 text-center text-sm font-semibold text-muted-foreground"
            >
              No projects match your search.
            </p>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-10 md:py-16">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col bg-mvcb-black px-8 py-12 sm:px-12 md:px-16 md:py-20"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] uppercase text-white md:text-5xl">
            Have a Project Like These?
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-400">
            Tell us about your project and we&apos;ll walk you through scope,
            timeline, and pricing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Action href="/contact" size="lg" withArrow>
              Start your project
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
