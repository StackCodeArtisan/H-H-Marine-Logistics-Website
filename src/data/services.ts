import type { Service } from "@/lib/types";

/**
 * Official service catalogue supplied by H.H. Marine & Logistics Ltd:
 * - Marine & Logistics Services (Barge Operations, Stevedoring Services, Shipping Services, Maritime Consulting)
 * - Engineering & Technical Consultancy (integrated marine, port, coastal and water engineering)
 */
export const services: Service[] = [
  {
    slug: "barge-operations",
    category: "Marine & Logistics Services",
    title: "Barge Operations",
    shortTitle: "Barge Operations",
    icon: "ship",
    image: "shipDock",
    summary:
      "Efficient and reliable barge operations for the transportation of cargo and materials across inland and coastal waterways.",
    description:
      "We provide efficient and reliable barge operations for the transportation of cargo and materials across inland and coastal waterways. Our operations prioritise safety, operational efficiency and timely delivery, offering dependable marine transportation solutions tailored to our clients' logistics requirements.",
    capabilities: [
      "Inland and coastal waterway cargo transportation",
      "Material movement tailored to client logistics requirements",
      "Safety-first marine operations and schedule reliability",
      "Timely delivery across port and coastal corridors",
    ],
  },
  {
    slug: "stevedoring-services",
    category: "Marine & Logistics Services",
    title: "Stevedoring Services",
    shortTitle: "Stevedoring Services",
    icon: "container",
    image: "craneLoading",
    summary:
      "Professional onshore and offshore Stevedoring Services, including loading, unloading and cargo handling at ports and offshore platforms.",
    description:
      "We offer professional stevedoring services both onshore and offshore, including the loading, unloading and handling of cargo at ports and offshore platforms. Through efficient cargo handling, proper coordination and strict adherence to operational safety standards, we support faster vessel turnaround and seamless port and offshore operations.",
    capabilities: [
      "Onshore port cargo loading, unloading and handling",
      "Offshore platform cargo handling and support",
      "Operational coordination for faster vessel turnaround",
      "Strict adherence to operational safety standards",
    ],
  },
  {
    slug: "shipping-services",
    category: "Marine & Logistics Services",
    title: "Shipping Services",
    shortTitle: "Shipping",
    icon: "anchor",
    image: "portSunset",
    summary:
      "Comprehensive shipping solutions designed to facilitate service efficiency and customer satisfaction.",
    description:
      "We deliver comprehensive shipping solutions designed to facilitate service efficiency and customer satisfaction.",
    capabilities: [
      "Comprehensive shipping solutions",
      "Service efficiency across port calls and cargo operations",
      "Focus on customer satisfaction",
    ],
  },
  {
    slug: "maritime-consulting",
    category: "Marine & Logistics Services",
    title: "Maritime Consulting",
    shortTitle: "Maritime Consulting",
    icon: "compass",
    image: "portCranes",
    summary:
      "Strategic maritime consulting across operational and technical advisory, regulatory compliance and project development.",
    description:
      "We provide strategic maritime consulting services, offering professional guidance and tailored solutions across the maritime and logistics industry. From operational and technical advisory and regulatory compliance support to project development and industry-specific guidance, we help businesses navigate complex maritime challenges, improve operational efficiency and identify opportunities for sustainable growth. We focus on providing reliable, secure and cost-effective maritime solutions that meet our clients' business needs.",
    capabilities: [
      "Operational and technical advisory",
      "Regulatory compliance support",
      "Project development and industry-specific guidance",
      "Reliable, secure and cost-effective maritime solutions",
    ],
  },
  {
    slug: "engineering-technical-consultancy",
    category: "Engineering & Technical Consultancy",
    title: "Engineering & Technical Consultancy",
    shortTitle: "Engineering Consultancy",
    icon: "construction",
    image: "containerStacks",
    summary:
      "Integrated marine, port, coastal and water engineering consultancy—from feasibility studies and planning to design, supervision and implementation.",
    description:
      "We deliver integrated marine, port, coastal and water engineering consultancy solutions. From feasibility studies and planning to design, project supervision and implementation, we help clients develop sustainable infrastructure and manage complex water-related challenges.",
    expertise: [
      {
        title: "Water Resources Management",
        text: "Water resource planning, hydraulic engineering, flood protection, watershed management, GIS, MIS and sustainable water allocation.",
      },
      {
        title: "Coastal & Port Development",
        text: "Port infrastructure, dredging, coastal protection, oceanographic studies, hydrodynamic modelling and marine environmental management.",
      },
      {
        title: "Safe Potable Water Supply",
        text: "Water resource assessment, demand forecasting, treatment plant design, pumping, storage and distribution systems.",
      },
      {
        title: "Sewerage & Wastewater Treatment",
        text: "Domestic and industrial wastewater collection, treatment and reuse, sludge management and sustainable stormwater drainage.",
      },
    ],
    capabilities: [
      "Feasibility Studies, Outline Business Case (OBC) & Full Business Case (FBC)",
      "Engineering Design, Planning, Development and Rehabilitation",
      "Environmental Impact Assessment (EIA) and Market Surveys",
      "Economic and Socio-Economic Studies",
      "Tender Documentation and Bid Evaluation",
      "Construction Supervision and Project Management",
      "Monitoring, Coordination, Operations and Methods",
      "Advisory and Consultancy Services",
    ],
  },
];
