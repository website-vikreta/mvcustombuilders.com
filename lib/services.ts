/**
 * Single source of truth for every service: the /services grid, each
 * /services/[slug] subpage, and the header's Services dropdown all read
 * from this list instead of keeping their own copies in sync by hand.
 */

import { PHOTOS, type Photo } from "@/lib/project-photos";

export type ServiceCategory = "Structural" | "Interior" | "Exterior";

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  /** Short teaser used on the /services grid card. */
  description: string;
  /** Lowercase orange eyebrow above the subpage's H1, per the site's heading convention. */
  eyebrow: string;
  /** Longer opening paragraph for the subpage hero/intro. */
  intro: string;
  /** What's actually included, shown as a checklist on the subpage. */
  included: string[];
  image: string;
  imageAlt: string;
  /** Real job photos shown in the "Our work" gallery on the subpage. */
  gallery: Photo[];
};

export const SERVICES: Service[] = [
  {
    slug: "whole-home-renovation",
    title: "Whole-Home Renovation",
    category: "Structural",
    description:
      "Full structural renovations and gut rebuilds, from planning and permits through framing and finish work. We keep what's still sound and replace what isn't.",
    eyebrow: "one crew, one plan, the whole house",
    intro:
      "A whole-home renovation touches everything: framing, systems, and finishes, planned as one job instead of a string of separate contractors. We start with what the structure can actually support, then work backward to a scope and a schedule you can hold us to.",
    included: [
      "Permitting and plan review before any wall comes down",
      "Structural framing and load-bearing corrections",
      "Rough-in for electrical, plumbing, and HVAC",
      "Insulation, drywall, and finish carpentry",
      "One point of contact from demo to final walkthrough",
    ],
    image: "/images/services/whole-home-renovation.webp",
    imageAlt:
      "Open-plan kitchen and living space with a white staircase, finished after a full renovation.",
    gallery: [
      PHOTOS.kitchenDemoInProgress,
      PHOTOS.kitchenStaircaseOpen,
      PHOTOS.kitchenWoodIsland,
      PHOTOS.bathMarbleGlassShower,
      PHOTOS.basementFinished,
      PHOTOS.newBuildBefore,
      PHOTOS.newBuildAfter,
      PHOTOS.newHomeDrivewayWide,
    ],
  },
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    category: "Interior",
    description:
      "Custom cabinetry, integrated appliances, and stone counters in layouts built for how you actually live.",
    eyebrow: "built around how you actually cook",
    intro:
      "Most kitchen problems are layout problems: a dead corner, a fridge that blocks the door, an island nobody can walk around. We rework the layout first, then bring in the cabinetry, counters, and appliances that fit it.",
    included: [
      "Layout changes, including moving plumbing and gas lines",
      "Custom or semi-custom cabinetry",
      "Stone or quartz countertops",
      "Integrated appliance installation",
      "Tile, lighting, and hardware selection",
    ],
    image: "/images/projects/kitchen-island-hood.webp",
    imageAlt:
      "Finished white kitchen with a quartz island, farmhouse sink, and custom range hood.",
    gallery: [
      PHOTOS.kitchenGraniteIsland,
      PHOTOS.kitchenMarbleFloor,
      PHOTOS.kitchenWoodIsland,
      PHOTOS.kitchenStaircaseOpen,
      PHOTOS.kitchenDemoInProgress,
      PHOTOS.outdoorKitchenPatio,
    ],
  },
  {
    slug: "bathroom-renovation",
    title: "Bathroom Renovation",
    category: "Interior",
    description:
      "Custom tile, glass walk-in showers, heated floors, and new plumbing fixtures, fitted into the space you already have.",
    eyebrow: "every inch of a small room put to use",
    intro:
      "Most bathrooms don't give you a clean rectangle to work with. We plan around the plumbing stack and the framing that's actually there, then fit a walk-in shower, real storage, and floor heat into the space without a full addition.",
    included: [
      "Custom tile showers and walk-in enclosures",
      "Vanity, storage, and lighting layout",
      "Heated flooring where the subfloor allows it",
      "Plumbing fixture upgrades",
      "Waterproofing and ventilation done to code",
    ],
    image: "/images/projects/bath-lit-mirror-tan.webp",
    imageAlt:
      "Finished bathroom with a white vanity, backlit mirror, and a tiled walk-in shower.",
    gallery: [
      PHOTOS.bathMarbleTub,
      PHOTOS.bathMarbleVanity,
      PHOTOS.bathBlueTileWall,
      PHOTOS.bathLedVanity,
      PHOTOS.bathWalkInShower,
      PHOTOS.showerGrayTile,
      PHOTOS.bathMarbleGlassShower,
      PHOTOS.bathGlassShower,
      PHOTOS.bathBlackMarbleShower,
      PHOTOS.bathBlackFixturesTub,
      PHOTOS.bathCornerTub,
      PHOTOS.bathVanitySconces,
    ],
  },
  {
    slug: "basement-finishing",
    title: "Basement Finishing",
    category: "Interior",
    description:
      "Media rooms, home gyms, and guest suites, with proper egress and a moisture barrier in place before any finishes go on.",
    eyebrow: "the square footage you're already paying for",
    intro:
      "An unfinished basement is space you already own. We finish it with proper egress, a moisture barrier, and framing worked around the ductwork and posts already down there.",
    included: [
      "Egress windows where code requires them",
      "Moisture barriers and subfloor systems",
      "Framing around existing posts, ducts, and utilities",
      "Media rooms, home gyms, or guest suites",
      "Electrical rough-in for a bright, usable space",
    ],
    image: "/images/services/basement-finishing.webp",
    imageAlt:
      "Finished basement with a poured epoxy floor, recessed lighting, and white walls.",
    gallery: [
      PHOTOS.basementFinished,
    ],
  },
  {
    slug: "room-additions",
    title: "Room Additions",
    category: "Structural",
    description:
      "Second-story additions, sunrooms, and wing expansions, framed to match the roofline and framing your house already has.",
    eyebrow: "framed to match the house you already have",
    intro:
      "A second story or a sunroom only reads as part of the house if the framing, pitch, and siding lines actually match what's already there. We survey the existing structure first, then design the addition to tie into it.",
    included: [
      "Second-story pop-tops",
      "Sunrooms and wing expansions",
      "Foundation work sized for the new load",
      "Roofline and exterior matched to the original house",
      "Full permitting and inspection coordination",
    ],
    image: "/images/services/room-additions.webp",
    imageAlt:
      "New addition framed and sheathed onto the side of an existing house in winter.",
    gallery: [
      PHOTOS.additionBefore,
      PHOTOS.additionAfter,
      PHOTOS.additionFramingWinter,
      PHOTOS.navyHouseSideInProgress,
      PHOTOS.navyHouseRear,
      PHOTOS.roofTearoffHouse,
    ],
  },
  {
    slug: "exterior-renovation",
    title: "Exterior Renovation",
    category: "Exterior",
    description:
      "Porches, entry stairs, masonry, walkways, and driveways, rebuilt to take the weather and sit right with the rest of the house.",
    eyebrow: "the first thing anyone sees",
    intro:
      "The outside of a house takes the weather every day of the year. We rebuild porches and stairs, repair masonry, and redo concrete, pavers, and driveways with materials that hold up, finished so the new work looks like it belongs.",
    included: [
      "Porch and entry stair rebuilds",
      "Railings, columns, and exterior trim",
      "Masonry repair and repointing",
      "Concrete, paver walkways, and driveways",
      "Grading and drainage away from the house",
    ],
    image: "/images/projects/front-steps-after.webp",
    imageAlt:
      "Home exterior with new stone-veneer steps, white railing, and refreshed vinyl siding.",
    gallery: [
      PHOTOS.frontStepsDuring,
      PHOTOS.timberPorchEntry,
      PHOTOS.porchHouseFront,
      PHOTOS.frontPorchWalkway,
      PHOTOS.sideEntryStairs,
      PHOTOS.capeHouseLandscape,
      PHOTOS.garageBuild,
      PHOTOS.navyHouseAddition,
    ],
  },
  {
    slug: "framing-structural-repair",
    title: "Framing & Structural Repair",
    category: "Structural",
    description:
      "Sistered joists, load-bearing wall corrections, and beam replacement for houses that are settling or showing structural wear.",
    eyebrow: "fix the frame, not the symptom",
    intro:
      "A sagging floor or a cracked wall usually points to a framing problem underneath the finish. We open up the area, sister the joists or correct the load path, and close it back up so the same crack doesn't come back next year.",
    included: [
      "Sistered and reinforced floor joists",
      "Load-bearing wall corrections",
      "Beam sizing and replacement",
      "Settling and sag diagnosis before repair",
      "Engineer-reviewed structural plans where required",
    ],
    image: "/images/services/framing-structural-repair.webp",
    imageAlt:
      "Room opened to the studs mid-renovation, with a crew member working at the window.",
    gallery: [
      PHOTOS.additionFramingWinter,
      PHOTOS.newBuildBefore,
      PHOTOS.roofTearoffHouse,
      PHOTOS.kitchenDemoInProgress,
      PHOTOS.commercialBuildoutInProgress,
      PHOTOS.garageBuild,
    ],
  },
  {
    slug: "foundation-masonry-repair",
    title: "Foundation & Masonry Repair",
    category: "Structural",
    description:
      "Crack injection, underpinning, and repointing on brick and stone foundations. We find out why it cracked before we fix it.",
    eyebrow: "the part of the house you don't see",
    intro:
      "Foundation cracks and failing repointing get worse every season they're left alone. We track down the cause, whether that's water, settling, or old mortar, and fix it along with the crack you can see.",
    included: [
      "Crack injection and structural sealing",
      "Underpinning for settling foundations",
      "Brick and stone repointing",
      "Drainage correction around the foundation",
      "Load-bearing assessment before repair begins",
    ],
    image: "/images/services/foundation-masonry-repair.webp",
    imageAlt:
      "Footing forms with rebar set in an excavated trench beside a house.",
    gallery: [
      PHOTOS.patioFormingExcavation,
      PHOTOS.frontStepsDuring,
      PHOTOS.frontStepsAfter,
      PHOTOS.porchSlateTile,
    ],
  },
  {
    slug: "electrical-plumbing-upgrades",
    title: "Electrical & Plumbing Upgrades",
    category: "Structural",
    description:
      "Panel upgrades, rewiring, and repiping brought up to current code, planned as part of the renovation.",
    eyebrow: "code-current systems, planned with the renovation",
    intro:
      "Old wiring and old pipe don't get safer with age. We upgrade panels, rewire rooms, and repipe while the walls are open, as part of the renovation plan.",
    included: [
      "Panel upgrades and service increases",
      "Room and whole-house rewiring",
      "Repiping for supply and drain lines",
      "Code-required GFCI and AFCI protection",
      "Coordination with your renovation timeline",
    ],
    image: "/images/projects/salon-wide.webp",
    imageAlt:
      "Finished salon with new lighting circuits, wired styling stations, and backlit mirrors.",
    gallery: [
      PHOTOS.bathLedVanity,
      PHOTOS.salonMirrors,
      PHOTOS.cafeCounterFloor,
      PHOTOS.basementFinished,
      PHOTOS.kitchenIslandHood,
    ],
  },
  {
    slug: "flooring-installation",
    title: "Flooring Installation",
    category: "Interior",
    description:
      "Hardwood refinishing, engineered wood, and tile installed level and square, matched to a home's existing subfloor and transitions.",
    eyebrow: "level, square, and matched to the room",
    intro:
      "Subfloors are rarely perfectly level, and a floor installed out of square to the room shows it in every doorway transition. We check the subfloor first, then install hardwood, engineered wood, or tile so it sits flat and lines up.",
    included: [
      "Hardwood refinishing and repair",
      "Engineered wood installation",
      "Tile setting in wet and dry areas",
      "Subfloor leveling and repair",
      "Transition and trim work between rooms",
    ],
    image: "/images/projects/tile-feature-wall.webp",
    imageAlt: "Large-format polished porcelain floor tile in a room with a stone-pattern feature wall.",
    gallery: [
      PHOTOS.kitchenMarbleFloor,
      PHOTOS.cafeCounterFloor,
      PHOTOS.cafeDining,
      PHOTOS.salonFloor,
      PHOTOS.salonWide,
      PHOTOS.coveredLoggiaTile,
      PHOTOS.basementFinished,
      PHOTOS.bathCornerTub,
    ],
  },
  {
    slug: "custom-cabinetry-millwork",
    title: "Custom Cabinetry & Millwork",
    category: "Interior",
    description:
      "Built-in shelving, trim work, and cabinetry made to your room's actual measurements.",
    eyebrow: "built to the room's real dimensions",
    intro:
      "Stock cabinetry assumes a standard room, and real rooms rarely are one. We build shelving, built-ins, and trim to the measurements of the space itself.",
    included: [
      "Built-in shelving and window seats",
      "Custom kitchen and bath cabinetry",
      "Crown, base, and casing trim work",
      "Closet and pantry systems",
      "Finish carpentry matched to existing millwork",
    ],
    image: "/images/projects/kitchen-granite-island.webp",
    imageAlt: "White high-gloss kitchen cabinetry with an integrated fridge and a granite island.",
    gallery: [
      PHOTOS.kitchenIslandHood,
      PHOTOS.kitchenWoodIsland,
      PHOTOS.bathBlackMarbleShower,
      PHOTOS.bathLedVanity,
      PHOTOS.bathVanitySconces,
      PHOTOS.salonMirrors,
    ],
  },
  {
    slug: "interior-painting-drywall",
    title: "Interior Painting & Drywall",
    category: "Interior",
    description:
      "Skim-coated walls, patched plaster, and finish painting, done so you can't tell where the repair was.",
    eyebrow: "you shouldn't be able to find the patch",
    intro:
      "A patch that's visible under the paint is a patch done wrong. We skim-coat and finish walls so the repaired section blends into the wall around it instead of standing out every time the light hits it.",
    included: [
      "Skim-coating and plaster patching",
      "Drywall installation and repair",
      "Interior finish painting",
      "Trim and ceiling painting",
      "Surface prep before every coat",
    ],
    image: "/images/projects/kitchen-staircase-open.webp",
    imageAlt:
      "Open kitchen and staircase with new drywall and fresh white paint throughout.",
    gallery: [
      PHOTOS.commercialDemisingWall,
      PHOTOS.commercialBuildoutInProgress,
      PHOTOS.salonFloor,
      PHOTOS.basementFinished,
      PHOTOS.restroomPatternedTile,
    ],
  },
  {
    slug: "roof-replacement-repair",
    title: "Roof Replacement & Repair",
    category: "Exterior",
    description:
      "Full tear-offs and repairs on asphalt, slate, and flat roofing, with proper flashing and ventilation so the deck underneath lasts.",
    eyebrow: "the deck underneath matters as much as the shingles",
    intro:
      "Roofs often fail at the deck underneath, not only at the shingles. We check the sheathing and flashing during tear-off and fix what's underneath before the new roofing goes on, so the replacement actually lasts.",
    included: [
      "Full tear-offs on asphalt, slate, and flat roofing",
      "Deck repair and replacement where needed",
      "Flashing around chimneys and valleys",
      "Ventilation correction",
      "Spot repairs for isolated leaks",
    ],
    image: "/images/services/roof-replacement-repair.webp",
    imageAlt: "Two-story house with the roof opened up to the framing during a roof replacement.",
    gallery: [
      PHOTOS.roofTearoffHouse,
      PHOTOS.navyHouseAddition,
      PHOTOS.capeHouseLandscape,
      PHOTOS.newBuildAfter,
    ],
  },
  {
    slug: "siding-exterior-cladding",
    title: "Siding & Exterior Cladding",
    category: "Exterior",
    description:
      "Vinyl, fiber cement, and wood siding installed with correct house-wrap and flashing, matched to the home's original lines.",
    eyebrow: "house-wrap first, siding second",
    intro:
      "Siding fails early when the house-wrap and flashing underneath it are done wrong, no matter how good the siding itself is. We install both correctly and match the reveal and lines to the home's original proportions.",
    included: [
      "Vinyl, fiber cement, and wood siding",
      "House-wrap and flashing installation",
      "Trim and corner detailing",
      "Matching existing sightlines on additions",
      "Moisture barrier inspection before install",
    ],
    image: "/images/services/siding-exterior-cladding.webp",
    imageAlt: "House with new navy siding installed and materials staged in the yard.",
    gallery: [
      PHOTOS.navyHouseRear,
      PHOTOS.navyHouseSideInProgress,
      PHOTOS.additionAfter,
      PHOTOS.sideEntryStairs,
      PHOTOS.porchHouseFront,
      PHOTOS.newBuildAfter,
    ],
  },
  {
    slug: "deck-patio-construction",
    title: "Deck & Patio Construction",
    category: "Exterior",
    description:
      "Pressure-treated and composite decks, plus paver and concrete patios, built to code on proper footings.",
    eyebrow: "footings first, everything else follows",
    intro:
      "A deck is only as good as what's holding it up. We set footings to code depth before any framing goes in, then build pressure-treated or composite decking and paver or concrete patios on top of that.",
    included: [
      "Pressure-treated and composite decking",
      "Paver and concrete patios",
      "Code-depth footings and post bases",
      "Railing and stair construction",
      "Grading and drainage around the patio",
    ],
    image: "/images/projects/deck-landscaped-steps.webp",
    imageAlt: "Composite deck with a wide stair and railing set into landscaped beds.",
    gallery: [
      PHOTOS.deckGazebo,
      PHOTOS.deckWhiteRailing,
      PHOTOS.paverPatioLamp,
      PHOTOS.outdoorKitchenPatio,
      PHOTOS.porchSlateTile,
      PHOTOS.patioPaversRear,
      PHOTOS.poolPatioInProgress,
      PHOTOS.patioFormingExcavation,
      PHOTOS.coveredLoggiaTile,
      PHOTOS.poolPatioAfter,
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
