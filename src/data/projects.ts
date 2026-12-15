import type { Project } from "@/lib/types";

/**
 * Verified company projects ONLY — add an entry once the client supplies the
 * details and confirms it may be named publicly. Do NOT add the CEO's former
 * NPA policy work here (see src/data/experience.ts).
 *
 * While this list is empty the Projects page shows a professional empty state
 * instead of project cards. Adding an entry automatically switches the page to
 * the image-led project grid.
 */
export const projects: Project[] = [];

/** Types of engagement the company is set up to take on (from the service list — not completed work). */
export const engagementTypes = {
  pending: "Engagement types derived from the proposed services — client to confirm",
  items: [
    { icon: "compass", title: "Consultancy assignments", text: "Defined pieces of advisory work with an agreed scope, timeline and deliverables." },
    { icon: "landmark", title: "Port & operational reviews", text: "Reviews of port processes, cargo flow or logistics arrangements." },
    { icon: "users", title: "Industry engagement", text: "Participation in sector discussions, stakeholder engagement and policy work." },
  ],
} as const;

/** What each published case study will contain. */
export const caseStudyFields = ["Project name and location", "Year and duration", "Scope of our involvement", "Documented outcomes", "Project photographs (genuine, with permission)"];
