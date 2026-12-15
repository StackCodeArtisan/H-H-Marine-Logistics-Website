/**
 * Leadership experience — presented as company background, NOT as a personal
 * profile. No CEO photograph, name, portrait or profile section is used
 * anywhere on the site (client instruction, Nov 2026).
 *
 * IMPORTANT: the NPA initiatives below belong to the CEO's PREVIOUS
 * public-service career. Never present them as H.H. Marine & Logistics Ltd
 * projects (they must not appear in src/data/projects.ts).
 */
export const experience = {
  heading: "Experience shaped inside Nigeria's port system",
  /** Company Background / About Us paragraph */
  background:
    "H.H. Marine & Logistics Ltd is led by a Lead Consultant and CEO who spent his entire career with the Nigerian Ports Authority. Following his retirement from public service, he moved into consultancy and now works with a team of professionals supporting the maritime logistics ecosystem. He brings direct knowledge of how Nigeria's ports, regulators and cargo operations work.",
  npaBackground: {
    label: "Leadership background: Nigerian Ports Authority",
    /** Shown wherever the initiatives appear, so they are never read as company projects */
    attribution: "Public service experience of our CEO before he founded H.H. Marine & Logistics Ltd.",
    intro: "During his years in public service, he led policy reform and implementation including:",
    initiatives: [
      { title: "Barge Licensing", icon: "ship" },
      { title: "Empty Container Policy", icon: "container" },
      { title: "Export Processing Terminal", icon: "warehouse" },
      { title: "Supervision of the Electronic Call Up System", icon: "route" },
    ],
    outcome:
      "Together, these policy deployments changed how cargo operations run in the Lagos ports, improving traffic management and port efficiency.",
  },
} as const;
