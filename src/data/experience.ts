/**
 * Leadership industry background — Nigerian Ports Authority (NPA) policy context.
 *
 * IMPORTANT: the NPA initiatives below belong to CEO Mr Ayodele Durowaiye's
 * PREVIOUS public-service career before leading H.H. Marine & Logistics Ltd.
 * Never present them as H.H. Marine & Logistics Ltd corporate projects (they
 * must not appear in src/data/projects.ts).
 */
export const experience = {
  heading: "Experience shaped inside Nigeria's port system",
  /** Company Background / About Us paragraph */
  background:
    "H.H. Marine & Logistics Ltd is led by Chief Executive Officer Mr Ayodele Durowaiye, whose prior public-service career with the Nigerian Ports Authority spans port operations, marine coordination and sector policy reform. Working alongside experienced maritime practitioners and specialist technical partners, the company brings direct knowledge of how Nigeria's ports, regulators and cargo operations work.",
  npaBackground: {
    label: "Prior public-service background: Nigerian Ports Authority",
    /** Shown wherever the initiatives appear, so they are never read as company projects */
    attribution: "Prior public-service experience of our CEO, Mr Ayodele Durowaiye, before leading H.H. Marine & Logistics Ltd.",
    intro: "During his years in public service, he contributed to policy reform and implementation including:",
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
