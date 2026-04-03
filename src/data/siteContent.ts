export type Property = {
  id: string;
  name: string;
  summary: string;
  priceLabel: string;
  groupDealTarget: string;
  highlights: string[];
  investmentNotes: string[];
  nearbyIndustries?: string[];
  locationUrl: string;
  mediaUrl: string;
  idealFor: string;
  areaLabel?: string;
};

export type ProofProject = {
  title: string;
  description: string;
  driveUrl: string;
};

export const siteContent = {
  brand: {
    name: "Zenith Farmsteads & Homesteads",
    tagline: "Cultivate your future with lasting returns",
    primaryCtaLabel: "Schedule Site Visit",
    primaryCtaHref: "#contact",
    secondaryCtaLabel: "Request Brochure",
    secondaryCtaHref: "#brochures",
  },
  hero: {
    title: "Premium agri-land investment opportunities near Zaheerabad and Hallikhed",
    subtitle:
      "Group deal access across strategic highway locations with strong industrial and lifestyle potential.",
    stats: [
      { label: "Experience", value: "35+ years" },
      { label: "Land track record", value: "4,000+ acres" },
      { label: "Expected returns", value: "2X over 3 years*" },
    ],
  },
  opportunity: {
    title: "Why this micro-market is gaining attention",
    points: [
      "NIMZ development near Zaheerabad is projected to accelerate industrial growth and job creation.",
      "Strong highway connectivity via the Mumbai Highway and Gulbarga corridor.",
      "Nearby industrial names include MRF, Mahindra, Mungi, and Piramal Pharma.",
      "Residential and farm-living demand is expected to rise with employment inflow and infrastructure growth.",
    ],
  },
  about: {
    headline: "A partner for high-conviction land investments",
    summary:
      "Zenith Farmsteads & Homesteads curates agricultural land and open-plot opportunities across growth corridors near Zaheerabad and Hallikhed. We combine market mapping, group-deal negotiation, and clear site-visit planning to help buyers make informed decisions.",
    pillars: [
      {
        title: "Market-led selection",
        description:
          "Focus on highway-connected micro-markets with industrial activity and long-term lifestyle demand.",
      },
      {
        title: "Group deal leverage",
        description:
          "Aggregate buyer interest to negotiate better pricing and faster decision cycles.",
      },
      {
        title: "Transparency by design",
        description:
          "Structured site visits, curated media, and crisp context on returns, risks, and timelines.",
      },
    ],
    process: [
      {
        title: "Discovery and fit",
        description:
          "Understand your investment horizon, budget, and property preferences before shortlisting.",
      },
      {
        title: "Shortlist and site visit",
        description:
          "Share maps, media, and schedule on-ground visits to validate access and terrain.",
      },
      {
        title: "Group negotiation",
        description:
          "Align interested buyers and negotiate target pricing with the landholding company.",
      },
      {
        title: "Documentation and handover",
        description:
          "Coordinate legal checks, documentation, and final purchase workflows.",
      },
    ],
    diligence: [
      "Legal title and encumbrance verification.",
      "Boundary, access road, and survey confirmation.",
      "Infrastructure proximity and development risk review.",
      "Clear understanding of zoning and usage permissions.",
    ],
  },
  properties: [
    {
      id: "buchenalli",
      name: "Buchenalli",
      summary:
        "Highway-front agri-land cluster near Zaheerabad with strong industrial adjacency and NIMZ influence.",
      priceLabel: "1.1 Cr / acre",
      groupDealTarget: "Target 10-15 Lakhs lower in a group deal",
      idealFor: "Investment and potential return cycle in ~3 years",
      areaLabel: "Approx. 100 acres (location cluster)",
      investmentNotes: [
        "Strategic frontage on the Zaheerabad-Mumbai Highway supports logistics-led demand.",
        "Proximity to the Mahindra 1000-acre campus strengthens industrial pull.",
        "Group purchase structure targets 10-15 lakh reduction per acre.",
        "Positioned for medium-term appreciation tied to NIMZ growth cycles.",
      ],
      nearbyIndustries: [
        "MRF",
        "Mahindra (1000-acre campus)",
        "Mungi",
        "Piramal Pharma",
      ],
      highlights: [
        "On Zaheerabad-Mumbai Highway",
        "Around 5 minutes from Mahindra factory zone",
        "Close access to Zaheerabad and NIMZ influence belt",
      ],
      locationUrl: "https://maps.app.goo.gl/CC6sX25FXWrvhcHP8?g_st=aw",
      mediaUrl:
        "https://drive.google.com/drive/folders/1_rbjX9HgOBCLxPlQ7eEQgmy63cxvy8Rg?usp=sharing",
    },
    {
      id: "hallikhed",
      name: "Hallikhed K",
      summary:
        "Lake-view parcels with elevated terrain on the Gulbarga corridor, suited for farmhouse and lifestyle plots.",
      priceLabel: "20 Lakhs / acre",
      groupDealTarget: "Target 2-3 Lakhs lower in a group deal",
      idealFor: "Farm houses, lake-view parcels, and elevated terrain use-cases",
      areaLabel: "Approx. 150 acres",
      investmentNotes: [
        "Lower entry pricing supports long-term appreciation and lifestyle development.",
        "Elevated terrain provides views, natural drainage, and clear parcel demarcation.",
        "Highway connectivity between Humnabad and Gulbarga keeps access simple.",
        "Group deal target aims for 2-3 lakh reduction per acre.",
      ],
      highlights: [
        "On highway corridor between Humnabad and Gulbarga",
        "Lake-view pockets with elevated topography",
        "Suitable for farmhouse-oriented development",
      ],
      locationUrl: "https://maps.app.goo.gl/rYy92WdKdFVx1hKE9?g_st=aw",
      mediaUrl:
        "https://drive.google.com/drive/folders/1tBJDiqhj8d-5bE_ax1w--iBzKXo9_9iK?usp=sharing",
    },
  ] as Property[],
  proofProjects: [
    {
      title: "Project 1 (Zaheerabad region)",
      description: "Completed farm houses and plot development reference.",
      driveUrl:
        "https://drive.google.com/drive/folders/1l0AytP6Cg99Q246pn-3sOy6bfsittiZH?usp=sharing",
    },
    {
      title: "Project 2 (similar location)",
      description: "Completed farm lands and plots reference.",
      driveUrl:
        "https://drive.google.com/drive/folders/1nJVdxcr1nCTzsvO7HLY1juTEHXrOCFkv?usp=drive_link",
    },
  ] as ProofProject[],
  brochures: [
    {
      title: "Zenith Pitch NIMZ",
      href: "/brochures/Zenith_Pitch_NIMZ_NP.pdf",
    },
    {
      title: "Zenith Overview",
      href: "/brochures/Zenith_NP.pdf",
    },
    {
      title: "Zenith Pitch Buchenalli",
      href: "/brochures/Zenith_Pitch_Buchenalli_NP.pdf",
    },
  ],
  contact: {
    phone: "+91 799 524 8886",
    note: "Site visits can be planned any day as per availability.",
  },
  disclaimer:
    "*Pricing, projected discounts, and returns are indicative and subject to due diligence, market conditions, legal verification, and final agreement terms.",
};
