/**
 * Homepage copy. Every statement below is grounded in the client's company
 * profile; anything Tesselix has drafted beyond it carries `pending`.
 */

export const hero = {
  eyebrow: "Strategy & Execution",
  location: "Apapa, Lagos",
  headline: { lead: "Driving efficiency across the", accent: "maritime & logistics", tail: "ecosystem." },
  primaryCta: { label: "Explore Our Services", href: "/services" },
  secondaryCta: { label: "Discuss a Project", href: "/request-a-quote" },
};

export const intro = {
  eyebrow: "Who we are",
  statement:
    "A Nigerian marine, logistics and engineering consultancy built on hands-on industry and port experience.",
  body: [
    "H.H. Marine & Logistics Ltd, formerly HH Nigeria Ltd, is a limited liability company registered with the Corporate Affairs Commission in October 2000 (RC 393757).",
    "We deliver marine and logistics services—including barge operations, stevedoring, shipping solutions and maritime consulting—alongside integrated marine, port, coastal and water engineering consultancy for public and private sector clients.",
  ],
};

export const leadershipOverview = {
  eyebrow: "Leadership & Technical Expertise",
  heading: "Experienced executive leadership paired with specialist engineering expertise.",
  intro:
    "Our company combines institutional port management leadership with accredited hydraulic, coastal and port engineering support.",
  ceoSummary:
    "Leads H.H. Marine & Logistics Ltd’s corporate strategy, maritime operations and stakeholder engagement, drawing on prior senior operational and policy roles at the Nigerian Ports Authority.",
  associateSummary:
    "Independent technical partner supporting port, coastal and water engineering mandates with over 19 years of port planning, civil and hydraulic engineering experience.",
} as const;

export const whyUs = {
  eyebrow: "Why HH Marine",
  heading: "Objective advice, technical expertise and international standards.",
  intro:
    "As an independent consultancy, we provide objective professional advice, combining technical expertise, international standards and client-focused solutions. We work with government authorities, public institutions, international organisations and private investors.",
  pillars: [
    {
      icon: "scale",
      title: "Independent, objective professional advice",
      text: "We deliver unbiased technical and operational guidance built around international standards and client-focused solutions.",
    },
    {
      icon: "landmark",
      title: "Insight from inside the port system",
      text: "Chief Executive Officer Mr Ayodele Durowaiye brings senior operational and policy experience from the Nigerian Ports Authority to our work.",
    },
    {
      icon: "compass",
      title: "Integrated marine, coastal & water engineering",
      text: "From feasibility studies and business cases to engineering design, EIA, tendering and construction supervision.",
    },
    {
      icon: "handshake",
      title: "Trusted across public & private sectors",
      text: "We work alongside government authorities, public institutions, international organisations and private investors.",
    },
  ],
} as const;

export const capabilities = {
  eyebrow: "Operations & capabilities",
  heading: "Marine operations and integrated engineering expertise.",
  intro:
    "Our teams support clients from inland and coastal cargo movement through to feasibility studies, hydraulic and coastal engineering design, and construction supervision.",
  items: [
    { icon: "ship", title: "Barge & stevedoring operations" },
    { icon: "anchor", title: "Shipping & maritime consulting" },
    { icon: "landmark", title: "Coastal & port development" },
    { icon: "compass", title: "Water resources management" },
    { icon: "gauge", title: "Potable water & wastewater" },
    { icon: "file-text", title: "Feasibility, design & supervision" },
  ],
} as const;

/** Startup positioning: no statistics, projects, testimonials or client logos — by design. */
export const enquiry = {
  eyebrow: "Start a conversation",
  heading: "Discuss your maritime, logistics or engineering requirement.",
  text: "Tell us what you are working on and our team will respond to arrange a conversation.",
};
