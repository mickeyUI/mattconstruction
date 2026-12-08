import { EXTRACTED_PROJECTS } from "./extracted-projects";

export interface ProjectImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface ProjectNarrativeSection {
  heading: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  categories?: string[];
  location: string;
  owner?: string;
  architect: string;
  size?: string;
  leedRating?: string;
  image: string;
  gallery: ProjectImage[];
  highlights: ProjectHighlight[];
  lead: string;
  narrative: ProjectNarrativeSection[];
  awards: string[];
  photoCredit?: string;
}

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: "the-landmark-los-angeles",
    title: "The Landmark Los Angeles",
    category: "Residential High-Rise",
    categories: ["Current Projects", "Multi-Family / Mixed Use"],
    location: "West Los Angeles, CA",
    owner: "Douglas Emmett",
    architect: "Gensler",
    size: "415,000 SF",
    image: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles.webp",
    gallery: [
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-2.jpg",
        alt: "The Landmark Los Angeles exterior view 1",
        label: "Landmark Los Angeles — 01",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-4.jpg",
        alt: "The Landmark Los Angeles exterior view 2",
        label: "Landmark Los Angeles — 02",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-5.jpg",
        alt: "The Landmark Los Angeles exterior view 3",
        label: "Landmark Los Angeles — 03",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-6.jpg",
        alt: "The Landmark Los Angeles exterior view 4",
        label: "Landmark Los Angeles — 04",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-7.jpg",
        alt: "The Landmark Los Angeles exterior view 5",
        label: "Landmark Los Angeles — 05",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/the-landmark-los-angeles-9.jpg",
        alt: "The Landmark Los Angeles exterior view 6",
        label: "Landmark Los Angeles — 06",
      },
    ],
    highlights: [
      { value: "34", label: "Stories" },
      { value: "349 ft", label: "Tower Height" },
      { value: "376", label: "Apartments" },
      { value: "415,000 SF", label: "Project Size" },
      { value: "40,000 SF", label: "Landscaped Park" },
    ],
    lead: "The Landmark Apartments is the first residential high-rise to be built west of the 405 Freeway in more than 40 years—a 34-story glass-and-steel tower featuring 376 residences, including 16 affordable units, anchored by a 40,000 SF landscaped park at Wilshire and Stoner Avenue.",
    narrative: [
      {
        heading: "Architecture & Amenities",
        body: "Rising 349 feet with floor-to-ceiling windows, horizontal balcony planes, and glass guardrails intersected by vertical elements to a rooftop cornice, the tower integrates into the Brentwood modernist context with a distinct contemporary language. Amenities include a Jr. Olympic-size pool, a 2,500 SF fitness center with an outdoor yoga deck, lobby, alfresco lounge with fire pits, and an on-site café.",
      },
      {
        heading: "Surgical Construction Through an Active Garage",
        body: "Previously home to a Pavilions supermarket, the high-rise had to be built directly through an existing, operating parking structure serving a neighboring 18-story office tower. Rather than demolishing a section and building from an emptied core, MATT engineered an elaborate shoring system and property tiebacks so the garage remained structurally intact and safely operational for commuters throughout construction.",
      },
    ],
    awards: [
      "2023 | LABC Los Angeles Architectural Award",
      "2023 | Chicago Athenaeum: Museum of Design and Architecture and Design, American Architecture Award",
      "2022 | LABJ Commercial Real Estate Gold Award, Multi-Family",
      "2022 | Structural Engineers Association of Southern California (SEAOSC), Award of Merit: New Construction",
      "2022 | ENR Regional Best Project, Residential/Hospitality",
    ],
  },
  {
    slug: "one-westside",
    title: "One Westside",
    category: "Adaptive Reuse / Creative Office",
    categories: ["Adaptive Reuse", "Office / Creative Space"],
    location: "Los Angeles, CA",
    owner: "Hudson Pacific Properties",
    architect: "Gensler",
    size: "584,000 SF",
    image: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/one-westside-1.jpg",
    gallery: [
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/one-westside-1.jpg",
        alt: "One Westside view 1",
        label: "One Westside — 01",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/one-westside-3.jpg",
        alt: "One Westside view 2",
        label: "One Westside — 02",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/one-westside-4.jpg",
        alt: "One Westside view 3",
        label: "One Westside — 03",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/one-westside-5.jpg",
        alt: "One Westside view 4",
        label: "One Westside — 04",
      },
    ],
    highlights: [
      { value: "584,000 SF", label: "Creative Campus" },
      { value: "33%", label: "Embodied Carbon Saved" },
      { value: "75%", label: "Debris Diverted" },
      { value: "3", label: "Converted Stories" },
    ],
    lead: "One Westside represents the unprecedented adaptive reuse of Los Angeles' iconic Westside Pavilion shopping mall into a 584,000-square-foot, Class-A creative office campus, now home to Google.",
    narrative: [
      {
        heading: "Selective Structural Demolition",
        body: "To transform the nearly 600,000 SF three-story mall into an indoor-outdoor creative workplace, almost one-third of the third level had to be removed without compromising the remaining structure. MATT performed detailed surveying and layout calculations prior to making surgical cuts into concrete and steel beams, while collaborating closely with the design team to reconcile 1980s as-built drawings with new fabrication plans.",
      },
      {
        heading: "Sustainability & Material Reuse",
        body: "By stripping away the former shopping center's opaque skin and embracing its architectural steel core, the project achieved a 33% reduction in embodied carbon and diverted 75% of construction and demolition debris from landfills. Updated electrical, mechanical, and sensor-driven water systems deliver high-efficiency campus performance.",
      },
    ],
    awards: [
      "2023 | American Architecture Award, Chicago Athenaeum Museum of Architecture and Design",
      "2022 | LABJ Commercial Real Estate Gold Award, Redevelopment",
      "2022 | LABC Architectural Award, Commercial Office Buildings",
      "2022 | SCDF Design Award, Adaptive Reuse | Renovation | Historic Preservation",
      "2022 | ENR Regional Best Project, Office/Retail/Mixed-Use",
      "2022 | NAIOP SoCal Award, Redevelopment/Renovation of the Year",
    ],
  },
  {
    slug: "bel-air-residence",
    title: "Bel Air Residence",
    category: "Private Residence",
    categories: ["Estate Homes"],
    location: "Bel Air, CA",
    architect: "ShubinDonaldson",
    image: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/bel-air-residence-1.jpg",
    gallery: [
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/bel-air-residence-1.jpg",
        alt: "Bel Air Residence view 1",
        label: "Bel Air Residence — 01",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/bel-air-residence-2.jpg",
        alt: "Bel Air Residence view 2",
        label: "Bel Air Residence — 02",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/bel-air-residence-3.jpg",
        alt: "Bel Air Residence view 3",
        label: "Bel Air Residence — 03",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/bel-air-residence-4.jpg",
        alt: "Bel Air Residence view 4",
        label: "Bel Air Residence — 04",
      },
    ],
    highlights: [
      { value: "2:1", label: "Hillside Grade" },
      { value: "Modernist", label: "Architectural Style" },
      { value: "Expedited", label: "Delivery Schedule" },
    ],
    lead: "An expansive modernist luxury getaway in Bel Air, built on an expedited schedule across a steep hillside site.",
    narrative: [
      {
        heading: "Hillside Precision & Coordination",
        body: "MATT Construction navigated a challenging 2:1 hillside grade while coordinating closely with government agencies and operating within strict neighborhood work-hour restrictions to deliver this modernist retreat on an accelerated timeline.",
      },
    ],
    awards: [],
  },
  {
    slug: "waldorf-astoria-beverly-hills",
    title: "Waldorf Astoria Beverly Hills",
    category: "Luxury Hospitality",
    categories: ["Hospitality / Retail"],
    location: "Beverly Hills, CA",
    owner: "Oasis West Realty LLC / Alagem Capital Group",
    architect: "Pierre-Yves Rochon, Perkins + Will, Gensler",
    size: "394,000 SF",
    leedRating: "LEED Gold",
    image: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-1.jpg",
    gallery: [
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-1.jpg",
        alt: "Waldorf Astoria Beverly Hills Aerial",
        label: "Aerial",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-2.jpg",
        alt: "Waldorf Astoria Beverly Hills Exterior Santa Monica",
        label: "Exterior Santa Monica",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-3.jpg",
        alt: "Waldorf Astoria Beverly Hills Dusk Exterior",
        label: "Dusk Exterior",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-4.jpg",
        alt: "Waldorf Astoria Beverly Hills Balcony View Century City",
        label: "Balcony View Century City",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-5.jpg",
        alt: "Waldorf Astoria Beverly Hills Wilshire Deluxe Suite Seating",
        label: "Wilshire Deluxe Suite Seating",
      },
      {
        src: "https://igywt2syy2bdqujz.public.blob.vercel-storage.com/projects/waldorf-astoria-beverly-hills-12.jpg",
        alt: "Waldorf Astoria Beverly Hills Exterior Drone Wilshire",
        label: "Exterior Drone Wilshire",
      },
    ],
    highlights: [
      { value: "394,000 SF", label: "Project Size" },
      { value: "170", label: "Rooms (42 Suites)" },
      { value: "15 Levels", label: "13 Above / 2 Below" },
      { value: "314", label: "Valet Spaces" },
      { value: "LEED Gold", label: "Sustainability" },
    ],
    lead: "Set on the Beverly Hilton property, the Waldorf Astoria Beverly Hills evokes classic Hollywood glamour informed by California's Streamline Moderne style—pairing sweeping white stone curves, floor-to-ceiling glass, and bronze accents with interiors by Pierre-Yves Rochon.",
    narrative: [
      {
        heading: "Guest Experience & Hospitality Program",
        body: "All 170 luxury guestrooms, including 42 suites, feature oversized balconies and lanais extending living spaces outdoors, while third-floor Celebrity Villa Suites open onto expansive private garden patios. The property also houses the Waldorf Astoria Spa, luxury retail, lobby bar, multiple Jean-Georges restaurants, and a landscaped rooftop pool deck with VIP cabanas.",
      },
      {
        heading: "Fast-Track Execution Next to Live Events",
        body: "The fast-track build comprised two below-grade reinforced concrete levels for back-of-house and 314-car valet parking, topped by 13 post-tensioned concrete levels and a shared central plant serving both hotels. MATT concurrently renovated a Beverly Hilton wing while executing phased demolition right to the property line—keeping the adjacent hotel safely operational for signature events including the Golden Globe Awards.",
      },
    ],
    awards: [
      "2018 | ENR Regional Best Project Award of Merit, Hospitality",
      "2018 | LABJ Commercial Real Estate Gold Award, Hospitality",
      "2018 | LABC Architectural Award, Hospitality",
      "2017 | Condé Nast Traveler's Top LA Hotel",
      "2015 | Cal/OSHA Golden Gate Award",
    ],
    photoCredit: "John Linden (aerial exteriors)",
  },
];

export const PROJECTS: Project[] = [...FEATURED_PROJECTS, ...EXTRACTED_PROJECTS];

export const PROJECT_CATEGORIES: string[] = [
  "Current Projects",
  "Museum / Cultural",
  "Studio / Soundstages",
  "Multi-Family / Mixed Use",
  "Hospitality / Retail",
  "Higher Education",
  "Private Schools K-12",
  "Estate Homes",
  "Adaptive Reuse",
  "Historical Renovation / Seismic",
  "Las Vegas Projects",
  "Life Science",
  "Performing Arts",
  "Office / Creative Space",
  "Data Centers",
  "Sports / Athletics",
  "Parking",
];

/**
 * Looks up a single project record by its URL slug, returning undefined if no match exists.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/**
 * Returns all projects belonging to the given category name.
 */
export function getProjectsByCategory(category: string): Project[] {
  return PROJECTS.filter(
    (project) =>
      project.category === category ||
      (project.categories ? project.categories.includes(category) : false)
  );
}
