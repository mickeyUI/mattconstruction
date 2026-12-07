export interface Project {
  slug: string;
  title: string;
  location: string;
  image: string;
  awards: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "the-landmark-los-angeles",
    title: "The Landmark Los Angeles",
    location: "West Los Angeles, CA",
    image: "/projects/the-landmark-los-angeles.webp",
    awards: [
      "2023 | LABC Los Angeles Architectural Award",
      "2023 | Chicago Athenaeum: Museum of Design and Architecture and Design, American Architecture Award",
    ],
  },
  {
    slug: "one-westside",
    title: "One Westside",
    location: "Los Angeles, CA",
    image: "/projects/one-westside.webp",
    awards: [
      "2023 | American Architecture Award, Chicago Athenaeum Museum of Architecture and Design",
      "2022 | LABJ Commercial Real Estate Gold Award, Redevelopment",
    ],
  },
  {
    slug: "bel-air-residence",
    title: "Bel Air Residence",
    location: "Bel Air, CA",
    image: "/projects/bel-air-residence.webp",
    awards: [],
  },
  {
    slug: "waldorf-astoria-beverly-hills",
    title: "Waldorf Astoria Beverly Hills",
    location: "Beverly Hills, CA",
    image: "/projects/waldorf-astoria-beverly-hills.webp",
    awards: [
      "2018 | ENR Regional Best Project Award of Merit, Hospitality",
      "2018 | LABJ Commercial Real Estate Gold Award, Hospitality",
    ],
  },
];

/**
 * Looks up a single project record by its URL slug, returning undefined if no match exists.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
