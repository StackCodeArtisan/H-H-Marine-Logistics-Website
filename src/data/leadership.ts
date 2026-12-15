import type { LeadershipProfile } from "@/lib/types";

/**
 * Executive leadership profile for H.H. Marine & Logistics Ltd.
 *
 * SOURCES & ACCURACY RULES:
 * - Current company designation supplied by the client:
 *   Mr Ayodele Durowaiye — Chief Executive Officer (CEO), H.H. Marine & Logistics Ltd.
 * - LinkedIn URL (https://www.linkedin.com/in/ayodele-durowaiye-98815921/) could not be
 *   retrieved directly due to platform access restrictions; educational and historical
 *   NPA career details below draw on the preliminary public-record brief and secondary
 *   public sources and remain marked `pending` for client verification.
 * - All Nigerian Ports Authority (NPA) roles are strictly historical public-service
 *   background, never current employment.
 * - No portrait is displayed until an approved photograph is supplied by the client.
 */
export const ceoProfile: LeadershipProfile = {
  pending: "Verify historical NPA role details/dates and confirm approved portrait or LinkedIn link with client",
  eyebrow: "Our Leadership",
  heading: "Executive leadership shaped by port and maritime management",
  intro:
    "H.H. Marine & Logistics Ltd is led by an executive with direct operational, policy and stakeholder management experience inside Nigeria’s port system.",
  name: "Mr Ayodele Durowaiye",
  initials: "AD",
  designation: "Chief Executive Officer (CEO)",
  companyLine: "H.H. Marine & Logistics Limited",
  linkedinUrl: "https://www.linkedin.com/in/ayodele-durowaiye-98815921/",
  executiveOverview: [
    "Mr Ayodele Durowaiye serves as the Chief Executive Officer of H.H. Marine & Logistics Ltd, leading the company’s strategic direction, maritime and logistics advisory, and stakeholder engagement across Nigeria’s port and shipping sector.",
    "Before taking on private-sector leadership in maritime consultancy and logistics, he built an extensive public-service career within the Nigerian Ports Authority (NPA), working across port operations, marine coordination, policy formulation and executive port management.",
  ],
  npaBackgroundNote:
    "The Nigerian Ports Authority (NPA) appointments summarised below reflect prior public-service career experience before leading H.H. Marine & Logistics Ltd.",
  historicalRoles: [
    {
      title: "General Manager, Managing Director’s Office",
      organisation: "Nigerian Ports Authority (NPA)",
      period: "Appointed 2023 (historical public-service role)",
      description:
        "Reported responsibilities covered general operational matters, port management and executive-level coordination across port and marine functions.",
    },
    {
      title: "Senior Manager — Personal Assistant to the Managing Director (Operations & Marine)",
      organisation: "Nigerian Ports Authority (NPA)",
      period: "2012 – 2015",
      description:
        "Coordinated port operations and marine matters, prepared policy proposals and position papers on port and marine issues, and managed stakeholder engagement with terminal operators and shipping companies.",
    },
  ],
  focusAreas: [
    "Port operations & marine coordination",
    "Maritime policy proposals & position papers",
    "Terminal operator & shipping stakeholder engagement",
    "Strategic maritime & logistics management",
  ],
  academicQualifications: [
    {
      degree: "M.Sc. in Maritime Studies",
      specialization: "Specialisation in Ports & Shipping",
    },
    {
      degree: "B.Sc. in International Studies",
      institution: "University of Wales, Cardiff, United Kingdom",
    },
  ],
  leadershipFocus: {
    title: "Strategy & Execution",
    text: "At H.H. Marine & Logistics Ltd, his focus is translating institutional port knowledge and operational discipline into practical, reliable solutions for public authorities, terminal stakeholders, shipping interests and private investors.",
  },
};
