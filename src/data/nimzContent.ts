/** NIMZ investment deck — structured for /nimz hub and selective reuse (e.g. Buchenalli distances). */

export const nimzFigures = {
  strategicOverview: "/deck/nimz-strategic-overview.png",
  siteLayoutProcurement: "/deck/nimz-site-layout-procurement.png",
  rrrLanduseTable: "/deck/nimz-rrr-landuse-table.png",
  infographicThreeColumn: "/deck/nimz-infographic-three-column.png",
  masterPlanLt: "/deck/nimz-master-plan-lt.png",
  masterPlanWide: "/deck/nimz-master-plan-wide.png",
  siteEnvironmental: "/deck/nimz-site-environmental.png",
  regionalContext: "/deck/nimz-regional-context.png",
  qr: "/deck/zenith-qr.png",
} as const;

export type NimzFigureKey = keyof typeof nimzFigures;

export const nimzContent = {
  pageTitle: "Investment opportunities near NIMZ",
  pageSubtitle:
    "National Investment and Manufacturing Zone context, connectivity, land-use scale, and how Zenith positions group-deal parcels in the corridor.",

  hero: {
    title: "NIMZ corridor investment context",
    subtitle:
      "Structured deck narrative: policy framework, industrial momentum, and land-use scale — aligned with how we underwrite Buchenalli and pipeline sites.",
    executiveSummary: [
      "The Zaheerabad–belt NIMZ programme is a state-led industrial and logistics anchor (policy + master planning), not a single map pin.",
      "Highway and ring-road connectivity ties the zone to Hyderabad, Mumbai Highway, and wider peninsular freight corridors.",
      "Land-use planning spans thousands of acres across industrial, logistics, support, and amenity uses — creating sustained employment and spillover demand.",
      "Zenith focuses on transparent group deals on highway-connected parcels where NIMZ-driven demand is a core thesis, not a footnote.",
    ],
  },

  nimzIntro: {
    title: "What is NIMZ?",
    paragraphs: [
      "The National Investment and Manufacturing Zone (NIMZ) programme clusters large-scale industrial development with supporting infrastructure and clear land-use frameworks. In Telangana, the Zaheerabad–Sangareddy belt is a focal growth corridor.",
      "The National Manufacturing Policy (NMP) concept and subsequent project-specific planning (including master-plan partners) translate policy intent into parcel-level procurement, environmental safeguards, and phased development.",
    ],
    projectFocus:
      "Our project focus stays practical: access, title clarity, group-negotiated pricing, and alignment with visible industrial anchors — not speculative promises.",
  },

  facts: {
    title: "Location and scale",
    mandals: "Zaheerabad, Sangareddy, and adjoining mandals in the Hyderabad growth influence zone.",
    totalAcres: "12,635",
    totalAcresLabel: "acres (indicative planned land bank context per public planning materials)",
    objective:
      "Attract domestic and global manufacturing, logistics, and allied services; generate employment; and strengthen regional supply chains.",
    tgiicLine:
      "Telangana State Industrial Infrastructure Corporation (TSIIC) / TGIIC-family entities typically anchor land aggregation, allotment policy, and infrastructure coordination for large industrial townships.",
  },

  connectivity: {
    title: "Connectivity highlights",
    bullets: [
      "Mumbai–Hyderabad highway and allied national highway corridors for north–south freight.",
      "Outer Ring Road (ORR) and regional road upgrades linking to Hyderabad employment centres.",
      "Rail and future logistics corridors (subject to final alignment notifications) as industrial depth increases.",
      "Proximity to Hyderabad airport and port/rail logistics for time-sensitive supply chains.",
    ],
  },

  marketOpportunity: {
    title: "Market opportunity",
    bullets: [
      "Large-scale job creation targets (public sources often cite lakhs of jobs over multi-year horizons) support housing and lifestyle land demand.",
      "Residential and farmhouse-adjacent land demand typically lags industrial employment — a multi-year demand curve investors should size conservatively.",
      "Agricultural land conversion pathways, zoning, and use permissions require legal verification on every parcel; we surface this early in conversations.",
      "Group deals allow retail-scale buyers to access negotiation leverage typically reserved for institutional land users.",
    ],
  },

  focusSectors: {
    title: "Focus sectors (illustrative)",
    items: [
      "Automotive and electric mobility supply chain",
      "Pharma, medical devices, and life sciences",
      "Engineering, capital goods, and precision manufacturing",
      "Food processing and cold chain",
      "Logistics, warehousing, and industrial services",
    ],
  },

  landUse: {
    title: "Indicative land-use mix",
    caption:
      "Source: L&T Infra Engg. executive summary. Final notified zoning and master plans prevail.",
    rows: [
      { category: "Industrial Zone", acres: "6,434.3", pct: "50.9" },
      { category: "Logistics Zone", acres: "658.4", pct: "5.2" },
      { category: "Green Zone", acres: "1,974.4", pct: "15.6" },
      { category: "Residential Zone", acres: "771.6", pct: "6.1" },
      { category: "Technical Infrastructure", acres: "383.7", pct: "3.0" },
      { category: "Utilities & Amenities", acres: "578.9", pct: "4.6" },
      { category: "Commercial Zone", acres: "460.7", pct: "3.6" },
      { category: "Social Zone", acres: "92.4", pct: "0.7" },
      { category: "Roads", acres: "1,280.6", pct: "10.1" },
    ],
    totalAcres: "12,635",
  },

  competitiveAdvantage: {
    title: "Competitive advantages for land investors",
    bullets: [
      "Scale and policy visibility: NIMZ is a named national programme, not a one-off private layout.",
      "Industrial co-location: marquee names and SME depth improve end-demand visibility versus isolated rural parcels.",
      "Infrastructure sequencing: roads, power, and water narratives are tracked in public domain — useful for timing and risk conversations.",
      "Zenith execution layer: curated parcels, group-deal discipline, and site-visit-first culture.",
    ],
  },

  standardOffer: {
    title: "Standard offer framing",
    text: "We present clear per-acre or per-gunta pricing bands, minimum plot sizes where applicable, group-deal thresholds, and a documented path from expression of interest to legal closure — with no surprise fee stacks.",
  },

  financialHighlight: {
    title: "Financial headline",
    text: "Deck materials sometimes reference multi-year return scenarios (for example, a 2X framing over a stated horizon). These are illustrative only, not guarantees.",
    disclaimerRef:
      "See site-wide disclaimer: pricing, projected discounts, and returns are indicative and subject to due diligence, market conditions, legal verification, and final agreement terms.",
  },

  pipelineSites: [
    {
      id: "buchenalli-ref",
      name: "Buchenalli",
      hook: "5 min from Mahindra Factory on Mumbai Highway. Survey 32-34, 40 acres available.",
      area: "Approx. 100 acres",
      offerLine: "1 acre agri-land + development agreement incl. 1,500 yards developed plot.",
      propertyHref: "/property/buchenalli",
    },
    {
      id: "mogudampalli",
      name: "Mogudampalli",
      hook: "Adjacent to 12,000 acres water belt and 13,000 acres forest area.",
      area: "200+ acres",
      offerLine: "1 acre agri-land + development agreement incl. 1,500 yards developed plot.",
    },
    {
      id: "hallikhed-ref",
      name: "Hallikhed",
      hook: "Centrally positioned on highway between Humnabad and Gulbarga.",
      area: "150 acres",
      offerLine: "1 acre agri-land + development agreement incl. 1,500 yards developed plot.",
      propertyHref: "/property/hallikhed",
    },
    {
      id: "kamalapur",
      name: "Kamalapur (Kherda-B)",
      hook: "Located on state highway, close to major towns and hill stations.",
      area: "250 acres",
      offerLine: "Karnataka farmland — site visit recommended.",
    },
  ] as const,

  upcomingIndustrial: {
    title: "Upcoming industrial developments (context)",
    caption: "Public announcements; timelines and scales can change — thesis context only.",
    items: [
      "ONE MOTO — 15 acres, ₹250 Cr investment, 500 direct + 2,000 indirect jobs",
      "LITE AUTO — 100 acres, ₹1,500 Cr investment, 9,000 direct + 18,000 indirect jobs",
      "TEV (Telangana Electric Vehicles) — ₹2,100 Cr for EV plant, 25,000 direct jobs",
      "VEIA — 511 acres, ₹1,000 Cr investment, 2,000 direct + 4,000 indirect jobs",
    ],
  },

  buchenalliDistances: [
    { label: "Hyderabad (Pujagutta)", km: "106" },
    { label: "Hyderabad (Kokapet)", km: "98" },
    { label: "Hyderabad (Kukatpally)", km: "96" },
    { label: "BHEL Junction", km: "87" },
    { label: "Patancheruvu", km: "81" },
    { label: "ORR", km: "77" },
    { label: "Sangareddy", km: "60" },
    { label: "Sadashivpet", km: "45" },
    { label: "Woxan University", km: "29" },
    { label: "Digwal", km: "19" },
    { label: "NIMZ", km: "15" },
    { label: "Zaheerabad", km: "5" },
  ] as const,

  visionMission: {
    vision:
      "To be the most trusted curator of highway-connected land opportunities where industrial growth and lifestyle demand intersect responsibly.",
    mission:
      "Aggregate informed buyers, negotiate transparent group deals, and deliver diligence-first pathways from first call to documentation.",
  },

  whyZenithDeck: {
    title: "Why Zenith (deck alignment)",
    bullets: [
      "35+ years of market experience across Telangana, Andhra Pradesh, and Karnataka.",
      "4,000+ acres of context across proprietary and client projects.",
      "Direct negotiation model aimed at reducing leakage and ambiguity.",
      "NIMZ thesis integrated into property selection — not generic farmland marketing.",
    ],
  },

  contactFooter: {
    note: "For scans, site visits, and pipeline availability — same channel as our main contact page.",
  },

  /** Figure placements: path + short caption for a11y and UI. */
  figureCaptions: {
    strategicOverview: "Strategic overview: regional placement of NIMZ relative to Hyderabad and key industrial anchors.",
    siteLayoutProcurement: "Site layout and procurement status legend (planning-phase graphic).",
    rrrLanduseTable: "RRR / expressway context and indicative land-use table.",
    infographicThreeColumn: "Decoding NIMZ: policy, connectivity, and company ecosystem (summary graphic).",
    masterPlanLt: "Conceptual master plan — L&T or equivalent planning partner graphic (illustrative).",
    masterPlanWide: "Alternate wide master-plan view for corridor scale.",
    siteEnvironmental: "Environmental sampling radii and monitoring context (illustrative).",
    regionalContext: "India and Telangana regional insets — macro location.",
    qr: "Scan to chat on WhatsApp or save the contact card.",
  } satisfies Record<NimzFigureKey, string>,
} as const;

export type PipelineSite = (typeof nimzContent.pipelineSites)[number];
