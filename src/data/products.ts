export type ProductCategory =
  | "Blocks & Masonry"
  | "Road & Drainage"
  | "Paving & Flooring";

export interface ProductSpecification {
  label: string;
  value: string;
  editableNote?: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  introduction: string;
  primaryImage: string;
  primaryImageAlt: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  applications: string[];
  highlights: string[];
  /**
   * Editable specifications — populate exact dimensions, compressive strength,
   * and finishes once confirmed by MS TAWAKKAL management.
   */
  specifications: ProductSpecification[];
  relatedSlugs: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Blocks & Masonry",
  "Road & Drainage",
  "Paving & Flooring",
];

export const PRODUCTS: Product[] = [
  {
    slug: "hollow-concrete-blocks",
    name: "Hollow Concrete Blocks",
    shortName: "Hollow Blocks",
    category: "Blocks & Masonry",
    seoTitle: "Hollow Concrete Blocks Supplier in Islamabad & Taxila | MS TAWAKKAL",
    seoDescription:
      "Durable hollow concrete blocks manufactured by MS TAWAKKAL for residential, commercial, and partition masonry in Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
    shortDescription:
      "Lightweight, precision-molded hollow masonry units engineered for efficient wall construction, reduced dead load, and practical thermal performance.",
    introduction:
      "MS TAWAKKAL manufactures hollow concrete blocks designed for clean alignment, consistent geometry, and dependable masonry performance across residential, commercial, and industrial construction projects in Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
    primaryImage: "/images/products/hollow-concrete-blocks-stack.jpg",
    primaryImageAlt:
      "Stacked hollow concrete blocks manufactured by MS TAWAKKAL",
    gallery: [
      {
        src: "/images/products/hollow-concrete-blocks-stack.jpg",
        alt: "Stacked hollow concrete blocks ready for dispatch",
        caption: "Stacked hollow concrete blocks prepared for project supply",
      },
      {
        src: "/images/products/hollow-concrete-blocks-yard.jpg",
        alt: "Hollow concrete blocks arranged in curing yard",
        caption: "Hollow concrete blocks curing in open yard rows",
      },
      {
        src: "/images/products/hollow-concrete-blocks-closeup.jpg",
        alt: "Close-up of hollow concrete block cores",
        caption: "Uniform core geometry for masonry walls and conduits",
      },
      {
        src: "/images/products/hollow-concrete-block-unit.jpg",
        alt: "Single hollow concrete block unit profile",
        caption: "Individual hollow block profile view",
      },
    ],
    applications: [
      "Non-load-bearing and partition walls",
      "Residential and multi-storey commercial buildings",
      "Industrial warehouses and enclosures",
      "Walls requiring concealed electrical or plumbing conduits",
    ],
    highlights: [
      "Reduced structural dead load compared to solid masonry",
      "Uniform edges for faster laying and cleaner plastering",
      "Hollow cores aid thermal and acoustic buffering",
      "Direct factory supply from GT Road, Margalla, Taxila",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm available sizes with our sales office",
        editableNote: "Editable — add confirmed L × W × H dimensions",
      },
      {
        label: "Strength / Mix Grade",
        value: "Project-specific grades available on enquiry",
        editableNote: "Editable — add confirmed PSI / MPa specs",
      },
      {
        label: "Finish",
        value: "Natural concrete grey, textured for mortar bonding",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["solid-concrete-blocks", "concrete-bricks", "concrete-kerbstones"],
  },
  {
    slug: "solid-concrete-blocks",
    name: "Solid Concrete Blocks",
    shortName: "Solid Blocks",
    category: "Blocks & Masonry",
    seoTitle: "Solid Concrete Blocks Supplier in Islamabad & Rawalpindi | MS TAWAKKAL",
    seoDescription:
      "Dense, high-strength solid concrete blocks supplied by MS TAWAKKAL for load-bearing walls, foundations, and heavy-duty masonry in Islamabad, Taxila, and Wah Cantt.",
    shortDescription:
      "Dense, solid precast masonry blocks built for load-bearing walls, foundational masonry, and demanding structural applications.",
    introduction:
      "Our solid concrete blocks are manufactured for projects that demand high density, dimensional consistency, and reliable load-bearing masonry performance. Supplied directly from our Taxila manufacturing plant to construction sites across Islamabad, Wah Cantt, and Rawalpindi.",
    primaryImage: "/images/products/solid-concrete-blocks-curing-yard.jpg",
    primaryImageAlt:
      "Rows of solid concrete blocks curing in an outdoor factory yard",
    gallery: [
      {
        src: "/images/products/solid-concrete-blocks-curing-yard.jpg",
        alt: "Solid concrete blocks lined up in curing yard",
        caption: "Solid concrete blocks laid out for systematic curing",
      },
      {
        src: "/images/products/solid-concrete-blocks-site.jpg",
        alt: "Stacked solid concrete blocks on a construction site",
        caption: "Solid blocks stacked for masonry wall construction",
      },
      {
        src: "/images/products/solid-concrete-block-unit.jpg",
        alt: "Single solid concrete block unit",
        caption: "Dense solid concrete block finish",
      },
      {
        src: "/images/products/solid-concrete-block-smooth.jpg",
        alt: "Solid concrete block rectangular profile",
        caption: "Clean-edged solid concrete block unit",
      },
    ],
    applications: [
      "Load-bearing exterior and interior walls",
      "Sub-structure and foundation masonry",
      "Commercial plazas, housing developments, and industrial units",
      "Heavy-duty perimeter and retaining masonry",
    ],
    highlights: [
      "Dense solid composition for heavy structural walls",
      "Consistent block faces for accurate course alignment",
      "Suitable for residential and commercial masonry work",
      "Bulk supply coordinated directly from our Taxila plant",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm available sizes with our sales office",
        editableNote: "Editable — add confirmed L × W × H dimensions",
      },
      {
        label: "Strength / Mix Grade",
        value: "Available as per project requirements",
        editableNote: "Editable — add confirmed compressive strength",
      },
      {
        label: "Finish",
        value: "Natural concrete grey",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["hollow-concrete-blocks", "concrete-bricks", "concrete-kerbstones"],
  },
  {
    slug: "concrete-bricks",
    name: "Concrete Bricks",
    shortName: "Concrete Bricks",
    category: "Blocks & Masonry",
    seoTitle: "Concrete Bricks Manufacturer in Islamabad & Taxila | MS TAWAKKAL",
    seoDescription:
      "Uniform precast concrete bricks manufactured by MS TAWAKKAL for durable residential and commercial masonry across Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
    shortDescription:
      "Uniform, cleanly edged concrete bricks offering dependable masonry strength and consistent dimensions for modern construction.",
    introduction:
      "MS TAWAKKAL produces concrete bricks with crisp edges and uniform sizing, offering builders and contractors a consistent alternative for masonry walls, partitions, and finishing work across Islamabad and surrounding cities.",
    primaryImage: "/images/products/concrete-bricks-unit.jpg",
    primaryImageAlt: "Precast concrete bricks by MS TAWAKKAL",
    gallery: [
      {
        src: "/images/products/concrete-bricks-unit.jpg",
        alt: "Set of four uniform concrete bricks",
        caption: "Sharp-edged precast concrete bricks",
      },
      {
        src: "/images/products/concrete-bricks-pallet.jpg",
        alt: "Strapped pallets of concrete masonry bricks",
        caption: "Strapped concrete brick units ready for dispatch",
      },
    ],
    applications: [
      "Residential and commercial masonry walls",
      "Partition walls and architectural brickwork",
      "Parapet walls, pillars, and site structures",
      "General civil construction and repair work",
    ],
    highlights: [
      "Consistent dimensions for neat mortar joints",
      "Clean, square edges reduce plaster wastage",
      "Dependable masonry performance in local weather",
      "Available for bulk project orders and contractor supply",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm standard brick dimensions on enquiry",
        editableNote: "Editable — add confirmed brick size",
      },
      {
        label: "Material",
        value: "Precast cement concrete",
      },
      {
        label: "Finish",
        value: "Natural concrete grey",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["solid-concrete-blocks", "hollow-concrete-blocks", "concrete-pavers"],
  },
  {
    slug: "concrete-kerbstones",
    name: "Concrete Kerbstones",
    shortName: "Kerbstones",
    category: "Road & Drainage",
    seoTitle: "Concrete Kerbstones Supplier in Islamabad & Taxila | MS TAWAKKAL",
    seoDescription:
      "Heavy-duty precast concrete kerbstones manufactured by MS TAWAKKAL for roads, housing societies, walkways, and medians in Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
    shortDescription:
      "Heavy-duty precast road kerbstones engineered for boulevards, housing society streets, footpaths, and traffic medians.",
    introduction:
      "Manufactured at our Margalla, Taxila facility, MS TAWAKKAL concrete kerbstones provide clean road edging, pedestrian separation, and long-term structural resilience for housing societies, commercial developments, parking zones, and road infrastructure.",
    primaryImage: "/images/products/concrete-kerbstones-yard.jpg",
    primaryImageAlt:
      "Stacked precast concrete kerbstones at MS TAWAKKAL factory yard",
    gallery: [
      {
        src: "/images/products/concrete-kerbstones-yard.jpg",
        alt: "Stacked chamfered concrete kerbstones in factory stockyard",
        caption: "Chamfered precast concrete kerbstones stacked in our yard",
      },
      {
        src: "/images/products/concrete-kerbstones-rows.jpg",
        alt: "Rows of precision-molded concrete kerbstones",
        caption: "Precision-molded kerbstone profiles ready for loading",
      },
      {
        src: "/images/products/concrete-kerbstones-factory.jpg",
        alt: "Concrete kerbstone stockyard with raw aggregate piles",
        caption: "Manufacturing yard stock ready for infrastructure supply",
      },
      {
        src: "/images/products/concrete-kerbstones-stacked.jpg",
        alt: "Heavy-duty square profile concrete kerbstones",
        caption: "Heavy-duty kerbstone units stacked for dispatch",
      },
      {
        src: "/images/products/concrete-kerbstone-inspection.jpg",
        alt: "Dimensional inspection of concrete kerbstone",
        caption: "Dimensional verification on finished concrete kerbstone",
      },
    ],
    applications: [
      "Housing society roads and main boulevards",
      "Roadside medians, roundabouts, and traffic islands",
      "Footpaths, walkways, and landscape edging",
      "Commercial parking lots and industrial yards",
    ],
    highlights: [
      "Clean chamfered and straight profiles for neat road alignment",
      "Designed to pair seamlessly with concrete water channels",
      "High stock availability for phased infrastructure projects",
      "Direct loading and dispatch from GT Road, Margalla, Taxila",
    ],
    specifications: [
      {
        label: "Available Profiles",
        value: "Chamfered / Half-battered and straight profiles (confirm availability)",
        editableNote: "Editable — add confirmed profile codes",
      },
      {
        label: "Available Sizes",
        value: "Confirm exact kerbstone dimensions with our team",
        editableNote: "Editable — add confirmed length × height × thickness",
      },
      {
        label: "Finish",
        value: "Natural concrete grey (paint-ready for road markings)",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["concrete-water-channels", "concrete-tuff-tiles", "concrete-pavers"],
  },
  {
    slug: "concrete-tuff-tiles",
    name: "Concrete Tuff Tiles",
    shortName: "Tuff Tiles",
    category: "Paving & Flooring",
    seoTitle: "Concrete Tuff Tiles Supplier in Islamabad & Rawalpindi | MS TAWAKKAL",
    seoDescription:
      "Interlocking concrete tuff tiles manufactured by MS TAWAKKAL for driveways, streets, parking areas, and commercial plazas in Islamabad, Taxila, and Wah Cantt.",
    shortDescription:
      "Interlocking heavy-duty concrete tuff tiles built to handle vehicular loads, pedestrian traffic, and outdoor weather conditions.",
    introduction:
      "MS TAWAKKAL concrete tuff tiles combine tight interlocking geometry with durable surface finishes for driveways, streets, parking bays, and public walkways. Available in classic grey and architectural color blends to suit residential and commercial exteriors.",
    primaryImage: "/images/products/concrete-tuff-tiles-installed.jpg",
    primaryImageAlt:
      "Installed multi-color interlocking concrete tuff tiles",
    gallery: [
      {
        src: "/images/products/concrete-tuff-tiles-installed.jpg",
        alt: "Installed multi-color zig-zag concrete tuff tiles",
        caption: "Multi-color interlocking tuff tiles laid in zig-zag pattern",
      },
      {
        src: "/images/products/concrete-tuff-tiles-yard.jpg",
        alt: "Stacked grey interlocking concrete tuff tiles in factory yard",
        caption: "Interlocking grey tuff tiles stacked for bulk supply",
      },
      {
        src: "/images/products/concrete-tuff-tiles-closeup.jpg",
        alt: "Close-up of interlocking concrete tuff tile joints",
        caption: "Tight interlocking edges for load distribution",
      },
      {
        src: "/images/products/concrete-tuff-tiles-hex.jpg",
        alt: "Hexagonal concrete tuff tiles stacked in stockyard",
        caption: "Hexagonal concrete tuff tile stock",
      },
    ],
    applications: [
      "Residential driveways, ramps, and car porches",
      "Housing society streets and service lanes",
      "Commercial parking lots and petrol stations",
      "Industrial yards, footpaths, and public plazas",
    ],
    highlights: [
      "Interlocking shapes resist shifting under vehicle loads",
      "Multiple shapes and color options available on order",
      "Low-maintenance outdoor surface that allows easy spot repair",
      "Reliable supply for both residential and bulk street projects",
    ],
    specifications: [
      {
        label: "Available Shapes",
        value: "Interlocking / Zig-Zag, Hexagonal, and custom stock (confirm availability)",
        editableNote: "Editable — list confirmed mold shapes",
      },
      {
        label: "Thickness Options",
        value: "Confirm available thickness grades with our team",
        editableNote: "Editable — e.g. 60mm / 80mm once confirmed",
      },
      {
        label: "Colors",
        value: "Natural Grey, Red, Charcoal, Yellow (subject to order)",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["concrete-pavers", "concrete-kerbstones", "concrete-water-channels"],
  },
  {
    slug: "concrete-pavers",
    name: "Concrete Pavers",
    shortName: "Concrete Pavers",
    category: "Paving & Flooring",
    seoTitle: "Concrete Pavers Supplier in Islamabad & Taxila | MS TAWAKKAL",
    seoDescription:
      "Architectural precast concrete pavers manufactured by MS TAWAKKAL for walkways, courtyards, driveways, and landscaping across Islamabad, Taxila, and Rawalpindi.",
    shortDescription:
      "Versatile rectangular and patterned concrete pavers designed for refined outdoor landscapes, walkways, and courtyards.",
    introduction:
      "Our concrete pavers offer clean architectural lines and flexible laying patterns—such as herringbone, stretcher bond, and decorative tile layouts—bringing lasting durability and visual order to driveways, patios, parks, and commercial frontages.",
    primaryImage: "/images/products/concrete-pavers-herringbone.jpg",
    primaryImageAlt:
      "Herringbone red and grey concrete pavers installed on a walkway",
    gallery: [
      {
        src: "/images/products/concrete-pavers-herringbone.jpg",
        alt: "Installed herringbone pattern red and grey concrete pavers",
        caption: "Herringbone red and grey concrete paver installation",
      },
      {
        src: "/images/products/concrete-pavers-installation.jpg",
        alt: "On-site installation of concrete pavers along a landscaped path",
        caption: "Active site installation of rectangular concrete pavers",
      },
      {
        src: "/images/products/concrete-pavers-patterned.jpg",
        alt: "Patterned terracotta concrete paver tiles",
        caption: "Decorative patterned concrete paver tiles",
      },
      {
        src: "/images/products/concrete-pavers-molded.jpg",
        alt: "Square grooved concrete paver tiles freshly molded",
        caption: "Cleanly molded square concrete pavers",
      },
    ],
    applications: [
      "Residential walkways, patios, and garden paths",
      "Commercial plazas, office forecourts, and entryways",
      "Driveways and landscaped housing society parks",
      "Institutional campuses and outdoor seating areas",
    ],
    highlights: [
      "Supports herringbone, running bond, and geometric patterns",
      "Clean dimensional tolerances for crisp joint lines",
      "Slip-resistant textured surfaces for outdoor safety",
      "Available in natural concrete grey and pigmented finishes",
    ],
    specifications: [
      {
        label: "Available Designs",
        value: "Rectangular pavers, square pavers, and patterned tiles",
        editableNote: "Editable — add confirmed pattern names",
      },
      {
        label: "Dimensions & Thickness",
        value: "Confirm available sizes with our sales office",
        editableNote: "Editable — add confirmed dimensions",
      },
      {
        label: "Finish Options",
        value: "Natural Grey, Terracotta Red, and custom blends on enquiry",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["concrete-tuff-tiles", "terrazzo-tiles", "concrete-kerbstones"],
  },
  {
    slug: "terrazzo-tiles",
    name: "Terrazzo Tiles",
    shortName: "Terrazzo Tiles",
    category: "Paving & Flooring",
    seoTitle: "Terrazzo Tiles Supplier in Islamabad & Rawalpindi | MS TAWAKKAL",
    seoDescription:
      "Precast terrazzo tiles manufactured by MS TAWAKKAL with natural marble aggregate finishes for durable residential and commercial flooring in Islamabad and Taxila.",
    shortDescription:
      "Precast terrazzo flooring tiles combining natural stone aggregates with a refined, long-wearing architectural surface.",
    introduction:
      "MS TAWAKKAL terrazzo tiles bring timeless speckled stone aesthetics and heavy-duty surface durability to residential homes, mosques, schools, offices, and commercial buildings. Crafted with selected aggregates for lasting visual appeal and easy maintenance.",
    primaryImage: "/images/products/terrazzo-tiles-collection.jpg",
    primaryImageAlt:
      "Assorted terrazzo tiles showcasing marble chip aggregate patterns",
    gallery: [
      {
        src: "/images/products/terrazzo-tiles-collection.jpg",
        alt: "Variety of terrazzo tile aggregate patterns and colors",
        caption: "Architectural terrazzo tile finishes with stone aggregates",
      },
      {
        src: "/images/products/terrazzo-tiles-duotone.jpg",
        alt: "Two-tone terrazzo tile samples",
        caption: "Contrasting terrazzo aggregate shades",
      },
      {
        src: "/images/products/terrazzo-tiles-palette.jpg",
        alt: "Color palette of precast terrazzo tiles",
        caption: "Selection of red, charcoal, cream, and white terrazzo tiles",
      },
    ],
    applications: [
      "Residential lounges, verandas, and courtyards",
      "Commercial corridors, lobbies, and retail spaces",
      "Schools, hospitals, mosques, and public buildings",
      "Stair landings and high-foot-traffic interior floors",
    ],
    highlights: [
      "Rich decorative marble-aggregate appearance",
      "Hard-wearing surface suited to high foot traffic",
      "Wide variety of color tones and chip sizes on order",
      "Easy to clean and polish over long service life",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm available tile sizes with our sales office",
        editableNote: "Editable — e.g. 12×12 in / 16×16 in once confirmed",
      },
      {
        label: "Surface Finish",
        value: "Pre-finished / grinding-ready terrazzo surface",
      },
      {
        label: "Color Options",
        value: "White, Grey, Charcoal, Red, Cream, and custom mixes on enquiry",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["chips-tiles", "concrete-pavers", "concrete-tuff-tiles"],
  },
  {
    slug: "chips-tiles",
    name: "Chips Tiles",
    shortName: "Chips Tiles",
    category: "Paving & Flooring",
    seoTitle: "Chips Tiles Manufacturer & Supplier in Islamabad | MS TAWAKKAL",
    seoDescription:
      "Durable precast marble chips tiles manufactured by MS TAWAKKAL for rooftops, verandas, terraces, and commercial floors in Islamabad, Taxila, and Rawalpindi.",
    shortDescription:
      "Classic precast marble-chips concrete tiles favored for rooftops, terraces, verandas, and high-traffic floors.",
    introduction:
      "Precast chips tiles remain one of the most practical and durable flooring solutions across Pakistan. MS TAWAKKAL supplies dense, cleanly cast chips tiles ideal for rooftops, terraces, corridors, and utility areas where longevity and straightforward installation matter.",
    primaryImage: "/images/products/chips-tiles-stacked.jpg",
    primaryImageAlt:
      "Stacked precast marble chips tiles at MS TAWAKKAL stockyard",
    gallery: [
      {
        src: "/images/products/chips-tiles-stacked.jpg",
        alt: "Grey marble chips tiles stacked in rows",
        caption: "Precast marble chips tiles stacked and ready for dispatch",
      },
      {
        src: "/images/products/terrazzo-tiles-palette.jpg",
        alt: "Color variations of chips and terrazzo floor tiles",
        caption: "Additional color aggregate options available on enquiry",
      },
    ],
    applications: [
      "Residential rooftops and sun-exposed terraces",
      "Verandas, balconies, and utility corridors",
      "Schools, mosques, and institutional flooring",
      "Commercial walkways and budget-conscious durable floors",
    ],
    highlights: [
      "Durable concrete backing with exposed marble-chip wear layer",
      "Practical for rooftop insulation and weather protection",
      "Uniform tile edges for neat floor alignment",
      "Consistent factory stock for residential and bulk orders",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm available tile sizes with our sales office",
        editableNote: "Editable — add confirmed tile dimensions",
      },
      {
        label: "Finish",
        value: "Natural marble-chip concrete surface",
      },
      {
        label: "Color Options",
        value: "Classic Grey, White, and custom aggregate shades on order",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["terrazzo-tiles", "concrete-pavers", "concrete-tuff-tiles"],
  },
  {
    slug: "concrete-water-channels",
    name: "Concrete Water Channels",
    shortName: "Water Channels",
    category: "Road & Drainage",
    seoTitle: "Concrete Water Channels Supplier in Islamabad & Taxila | MS TAWAKKAL",
    seoDescription:
      "Precast concrete water channels and roadside drainage units manufactured by MS TAWAKKAL for housing societies, roads, and paved yards in Islamabad and Taxila.",
    shortDescription:
      "Precast surface drainage channels engineered to direct rainwater cleanly along roadsides, kerbstones, and paved areas.",
    introduction:
      "MS TAWAKKAL manufactures precast concrete water channels built for effective surface rainwater runoff along streets, boulevards, housing societies, and paved yards. Designed to align cleanly beside kerbstones and interlocking pavers to protect road bases from water damage.",
    primaryImage: "/images/products/concrete-water-channels-roadside.jpg",
    primaryImageAlt:
      "Installed precast concrete water channels alongside road kerbstones",
    gallery: [
      {
        src: "/images/products/concrete-water-channels-roadside.jpg",
        alt: "Concrete water channels installed along a paved road next to kerbstones",
        caption: "Roadside installation of precast water channels and kerbstones",
      },
      {
        src: "/images/products/concrete-water-channels-production.jpg",
        alt: "Freshly cast concrete water channels curing on pallets at factory",
        caption: "Concrete water channels curing on pallets at our manufacturing yard",
      },
      {
        src: "/images/products/concrete-water-channel-unit.jpg",
        alt: "Single precast concrete water channel unit",
        caption: "Precast curved-dish water channel unit",
      },
      {
        src: "/images/products/concrete-water-channel-drainage.jpg",
        alt: "Installed concrete water channel between interlocking pavers",
        caption: "Surface drainage channel integrated into a paved yard",
      },
      {
        src: "/images/products/concrete-water-channel-profile.jpg",
        alt: "Close-up profile of concrete water channel",
        caption: "Curved drainage channel profile",
      },
      {
        src: "/images/products/concrete-water-channel-check.jpg",
        alt: "Thickness verification on concrete water channel",
        caption: "Dimensional check on precast concrete water channel",
      },
    ],
    applications: [
      "Housing society streets and main road shoulders",
      "Roadside drainage paired with concrete kerbstones",
      "Paved courtyards, parking lots, and industrial yards",
      "Stormwater management along walkways and driveways",
    ],
    highlights: [
      "Smooth concave dish profile promotes rapid rainwater runoff",
      "Pairs directly with MS TAWAKKAL kerbstones and pavers",
      "Helps prevent water pooling and road-edge erosion",
      "Produced in bulk at our Margalla, Taxila manufacturing facility",
    ],
    specifications: [
      {
        label: "Available Sizes",
        value: "Confirm available channel dimensions with our sales office",
        editableNote: "Editable — add confirmed L × W × H specs",
      },
      {
        label: "Profile",
        value: "Concave dish / surface drainage channel",
      },
      {
        label: "Material",
        value: "Precast cement concrete",
      },
      {
        label: "Supply Areas",
        value: "Islamabad, Faisal Hills, Taxila, Wah Cantt, Rawalpindi",
      },
    ],
    relatedSlugs: ["concrete-kerbstones", "concrete-tuff-tiles", "concrete-pavers"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}
