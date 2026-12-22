/**
 * Operations & Capabilities content.
 * Grounded in the official Marine & Logistics Services and Engineering & Technical Consultancy
 * briefs supplied by H.H. Marine & Logistics Ltd.
 */
export const operationsIntro = {
  statement: "Integrated marine operations and technical engineering consultancy across ports, waterways and infrastructure.",
  text: "We combine practical marine and logistics execution—spanning barge operations, onshore/offshore stevedoring services and shipping solutions—with independent marine, port, coastal and water engineering consultancy from feasibility through construction supervision.",
};

/** Client sectors and stakeholders we support across the maritime & infrastructure value chain. */
export const ecosystem = {
  heading: "Who we work with & the sector we serve",
  text: "As an independent consultancy and marine services provider, we deliver objective advice and operational support to public institutions and private enterprises.",
  nodes: [
    { icon: "landmark", label: "Government authorities" },
    { icon: "briefcase", label: "Public institutions" },
    { icon: "network", label: "International organisations" },
    { icon: "users", label: "Private investors" },
    { icon: "ship", label: "Shipping lines & offshore platforms" },
    { icon: "container", label: "Ports, terminals & cargo owners" },
  ],
} as const;

export const engineeringExpertise = {
  eyebrow: "Engineering & technical consultancy",
  heading: "Four core engineering disciplines",
  intro:
    "We deliver integrated marine, port, coastal and water engineering consultancy solutions. From feasibility studies and planning to design, project supervision and implementation, we help clients develop sustainable infrastructure and manage complex water-related challenges.",
  items: [
    {
      icon: "compass",
      title: "Water Resources Management",
      text: "Water resource planning, hydraulic engineering, flood protection, watershed management, GIS, MIS and sustainable water allocation.",
    },
    {
      icon: "anchor",
      title: "Coastal & Port Development",
      text: "Port infrastructure, dredging, coastal protection, oceanographic studies, hydrodynamic modelling and marine environmental management.",
    },
    {
      icon: "gauge",
      title: "Safe Potable Water Supply",
      text: "Water resource assessment, demand forecasting, treatment plant design, pumping, storage and distribution systems.",
    },
    {
      icon: "construction",
      title: "Sewerage & Wastewater Treatment",
      text: "Domestic and industrial wastewater collection, treatment and reuse, sludge management and sustainable stormwater drainage.",
    },
  ],
} as const;

export const technicalCapabilities = {
  eyebrow: "Services & capabilities",
  heading: "Project lifecycle support",
  items: [
    { icon: "file-text", title: "Feasibility Studies, Outline Business Case (OBC) & Full Business Case (FBC)" },
    { icon: "construction", title: "Engineering Design, Planning, Development and Rehabilitation" },
    { icon: "scale", title: "Environmental Impact Assessment (EIA) and Market Surveys" },
    { icon: "landmark", title: "Economic and Socio-Economic Studies" },
    { icon: "briefcase", title: "Tender Documentation and Bid Evaluation" },
    { icon: "users", title: "Construction Supervision and Project Management" },
    { icon: "gauge", title: "Monitoring, Coordination, Operations and Methods" },
    { icon: "compass", title: "Advisory and Consultancy Services" },
  ],
} as const;

export const approach = {
  heading: "How we work",
  steps: [
    { title: "Study & Plan", text: "Feasibility studies, OBC/FBC preparation, market surveys, and environmental and socio-economic assessments." },
    { title: "Design & Specify", text: "Engineering design, hydrodynamic and hydraulic modelling, rehabilitation planning, and tender documentation." },
    { title: "Procure & Coordinate", text: "Bid evaluation, regulatory compliance support, and alignment across technical, environmental, and commercial stakeholders." },
    { title: "Supervise & Deliver", text: "Construction supervision, project management, operational monitoring, and reliable marine and cargo execution." },
  ],
} as const;
