/**
 * About Us content.
 * Facts: company profile (registration, former name, sector, leadership background).
 * Mission, vision, values and approach are DRAFTS proposed by Tesselix for client
 * approval (`pending`). No CEO name, photograph or personal profile is used.
 */
export const overview = {
  eyebrow: "Company overview",
  statement:
    "We work in the Nigerian maritime, logistics and supply chain space, providing consultancy and other professional services.",
  body: [
    "H.H. Marine & Logistics Ltd is a limited liability company registered with the Corporate Affairs Commission in October 2000 (RC 393757). The company was formerly known as HH Nigeria Ltd.",
    "Our work draws on industry knowledge, professional expertise and a wide network of experienced practitioners. We support customers and stakeholders who need practical, informed advice on how Nigeria's ports, logistics and supply chains operate.",
  ],
};

/** Company history — dates only where documented. */
export const history = [
  {
    marker: "October 2000",
    title: "Incorporated as HH Nigeria Ltd",
    text: "Registered as a limited liability company with the Corporate Affairs Commission, RC 393757.",
  },
  {
    marker: "Renamed",
    title: "Became H.H. Marine & Logistics Ltd",
    text: "The company adopted its current name, reflecting its focus on the maritime and logistics sector.",
    pending: "Date of name change to be supplied by client",
  },
  {
    marker: "Today",
    title: "A growing consultancy",
    text: "Led by a Lead Consultant and CEO with a career in the Nigerian Ports Authority, working with a team of professionals across the maritime logistics ecosystem.",
  },
];

export const missionVision = {
  pending: "Draft wording proposed by Tesselix — client to approve or replace",
  mission:
    "To provide practical, informed consultancy and professional services that help organisations operate more efficiently across Nigeria's maritime, logistics and supply chain ecosystem.",
  vision:
    "To be a trusted Nigerian partner for maritime and logistics expertise, known for our understanding of the port system, our integrity and dependable delivery.",
};

export const values = {
  pending: "Draft values proposed by Tesselix — client to approve or replace",
  items: [
    { icon: "scale", title: "Integrity", text: "Honest, independent advice, even when the answer is not the one a client hoped for." },
    { icon: "compass", title: "Knowledge", text: "Advice grounded in how the port system actually works, not in theory alone." },
    { icon: "handshake", title: "Commitment", text: "A strong commitment to service delivery and to the stakeholders we work with." },
    { icon: "users", title: "Collaboration", text: "Working alongside clients and a network of professionals to find workable solutions." },
  ],
} as const;

export const commitment = {
  heading: "Committed to Nigeria's maritime and logistics sector",
  text: "Efficient ports and supply chains matter to importers, exporters and the wider economy. Our aim is to contribute practical knowledge that helps the sector work better, one client and one assignment at a time.",
};
