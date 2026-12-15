/**
 * Content conventions
 * -------------------
 * `[[ ... ]]`  inside any string marks a PLACEHOLDER awaiting client information.
 *              It renders as a highlighted marker during review, and
 *              `npm run check:content` (run automatically by `npm run build:release`)
 *              fails if any placeholder is left.
 * `pending`    marks content drafted by Tesselix that the client must confirm.
 */

export type Pending = { pending?: string };

export type ImageKey =
  "heroPort" | "portCranes" | "craneLoading" | "containerStacks" | "shipDock" | "portSunset" | "craneStack";

export type StockImage = {
  src: import("astro").ImageMetadata;
  alt: string;
  credit: string;
  /** Original page (free Unsplash License) */
  page: string;
};

export type ServiceExpertise = {
  title: string;
  text: string;
};

export type Service = Pending & {
  slug: string;
  category: "Marine & Logistics Services" | "Engineering & Technical Consultancy";
  title: string;
  shortTitle: string;
  icon: "anchor" | "landmark" | "route" | "construction" | "briefcase" | "ship" | "container" | "compass";
  image: ImageKey;
  summary: string;
  description: string;
  /** Why the service matters to the maritime industry (optional) */
  relevance?: string;
  /** Specialist disciplines within the service (e.g. Engineering & Technical Consultancy) */
  expertise?: ServiceExpertise[];
  /** Potential areas of professional support / capabilities */
  capabilities: string[];
};

export type AssociateProfile = {
  eyebrow: string;
  heading: string;
  intro: string;
  distinctionNote: string;
  name: string;
  designation: string;
  professionalIntroduction: string[];
  experienceResponsibilities: {
    summary: string[];
    focusAreas: string[];
  };
  academicQualifications: {
    degree: string;
    specialization?: string;
    institution: string;
    year: string;
  }[];
  registrationsMemberships: {
    credential: string;
    body: string;
    since: string;
  }[];
};

export type LeadershipProfile = Pending & {
  eyebrow: string;
  heading: string;
  intro: string;
  name: string;
  initials: string;
  designation: string;
  companyLine: string;
  linkedinUrl: string;
  portrait?: ImageKey;
  executiveOverview: string[];
  npaBackgroundNote: string;
  historicalRoles: {
    title: string;
    organisation: string;
    period?: string;
    description: string;
  }[];
  focusAreas: string[];
  academicQualifications: {
    degree: string;
    specialization?: string;
    institution?: string;
  }[];
  leadershipFocus: {
    title: string;
    text: string;
  };
};

export type Project = {
  slug: string;
  name: string;
  client: string;
  location: string;
  year: number;
  category: "Completed project" | "Consultancy assignment" | "Industry engagement";
  description: string;
  scope: string;
  outcome?: string;
  images: { src: string; alt: string }[];
};
