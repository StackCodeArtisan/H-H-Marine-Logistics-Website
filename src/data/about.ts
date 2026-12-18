/**
 * About Us content.
 * Facts: company profile (registration, former name, sector, leadership background).
 * Mission, vision, values and approach are DRAFTS proposed by Tesselix for client
 * approval (`pending`).
 */
export const overview = {
  eyebrow: "Company overview",
  statement:
    "We deliver marine and logistics services alongside integrated marine, port, coastal and water engineering consultancy.",
  body: [
    "H.H. Marine & Logistics Ltd is a limited liability company registered with the Corporate Affairs Commission in October 2000 (RC 393757). The company was formerly known as HH Nigeria Ltd.",
    "Our work brings together operational marine and logistics services—including barge operations, stevedoring, shipping solutions and maritime consulting—with integrated engineering consultancy backed by experienced practitioners and specialist technical associates.",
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
    title: "Marine, logistics & engineering consultancy",
    text: "Led by Chief Executive Officer Mr Ayodele Durowaiye, working alongside experienced maritime professionals and specialist technical partners serving public institutions and private clients.",
  },
];

export const missionVision = {
  pending: "Draft wording proposed by Tesselix — client to approve or replace",
  mission:
    "To deliver reliable marine and logistics services alongside independent, international-standard engineering and maritime consultancy for public and private sector clients.",
  vision:
    "To be a trusted Nigerian partner for marine operations, maritime advisory and coastal and water engineering, known for technical competence, integrity and dependable delivery.",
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
  heading: "Committed to Nigeria's maritime, logistics and infrastructure sector",
  text: "Efficient ports, waterways and water infrastructure matter to public institutions, businesses and the wider economy. Our aim is to deliver dependable marine operations and objective engineering and maritime advice, one assignment at a time.",
};
