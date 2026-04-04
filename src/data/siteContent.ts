export type Property = {
  id: string;
  name: string;
  summary: string;
  priceLabel: string;
  groupDealTarget: string;
  /** Primary still (JPG/WebP/PNG under public/). */
  heroImage: string;
  /** Optional alternate still for OG / posters. */
  shareImage?: string;
  /** Image gallery shown on listing/detail pages (no clips upfront). */
  gallery: string[];
  /** Optional fallback image per gallery slot (same order as gallery). */
  galleryFallbacks?: (string | undefined)[];
  /** MP4 paths under public/; shown in Site media on the property page. */
  clips?: string[];
  mapEmbedUrl: string;
  highlights: string[];
  investmentNotes: string[];
  metrics: { label: string; value: string }[];
  nearbyIndustries?: string[];
  locationUrl: string;
  /** Google Drive (or similar) folder with full-resolution / extra media — “Drive link” on property page. */
  mediaUrl?: string;
  idealFor: string;
  areaLabel?: string;
};

export type ProofProject = {
  title: string;
  description: string;
  clipsPage?: string;
  driveUrl?: string;
};

export type DeliveredProject = {
  id: string;
  title: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  clips?: string[];
  /** One poster URL per clip (same order as `clips`) for lazy placeholders and per-clip thumbnails. */
  clipPosters?: string[];
  highlights: string[];
};

export const siteContent = {
  brand: {
    name: "Zenith Farmsteads & Homesteads",
    tagline: "Cultivate your future with lasting returns",
    primaryCtaLabel: "Schedule Site Visit",
    primaryCtaHref: "#contact",
    secondaryCtaLabel: "Request Brochure",
    secondaryCtaHref: "/projects#brochures",
  },
  hero: {
    title: "Land that reads like a premium asset.",
    subtitle:
      "Group-deal agri-land near Zaheerabad & Hallikhed. Site visits on your schedule.",
    backdropImage: "/backgrounds/zenith-landscape.jpg",
    stats: [
      { label: "Projects delivered", value: "10+" },
      { label: "Plots sold", value: "500+" },
      { label: "Land developed", value: "4,000+ acres" },
      { label: "Experience", value: "35+ years" },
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
    vision:
      "To be the most trusted curator of highway-connected land opportunities where industrial growth and lifestyle demand intersect responsibly.",
    mission:
      "Aggregate informed buyers, negotiate transparent group deals, and deliver diligence-first pathways from first call to documentation.",
    whyZenithBullets: [
      "35+ years of real-estate experience across Telangana, Andhra Pradesh, and Karnataka.",
      "4,000+ acres procured/developed through proprietary and client projects.",
      "Direct deal model with no middlemen, aiming for stronger investor value.",
      "Focus on sustainable land use and long-term ecological value.",
    ],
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
      heroImage: "/media/buchenalli/buchenalli-01.jpg",
      shareImage: "/media/buchenalli/buchenalli-01.jpg",
      gallery: [],
      galleryFallbacks: [],
      clips: [
        "/media/buchenalli/buchenalli-03.mp4",
        "/media/buchenalli/buchenalli-04.mp4",
        "/media/buchenalli/buchenalli-05.mp4",
        "/media/buchenalli/buchenalli-06.mp4",
        "/media/buchenalli/buchenalli-07.mp4",
      ],
      mapEmbedUrl:
        "https://www.google.com/maps?q=17.5303,77.6762&z=17&hl=en&t=h&output=embed",
      idealFor: "Investment and potential return cycle in ~3 years",
      areaLabel: "Approx. 100 acres (location cluster)",
      metrics: [
        { label: "From Zaheerabad", value: "5 min" },
        { label: "From NIMZ", value: "15 km" },
        { label: "From ORR", value: "77 km" },
      ],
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
    },
    {
      id: "hallikhed",
      name: "Hallikhed",
      summary:
        "Lake-view parcels with elevated terrain on the Gulbarga corridor, suited for farmhouse and lifestyle plots.",
      priceLabel: "20 Lakhs / acre",
      groupDealTarget: "Target 2-3 Lakhs lower in a group deal",
      heroImage: "/media/hallikhed/hallikhed-01.jpg",
      shareImage: "/media/hallikhed/hallikhed-01.jpg",
      gallery: [
        "/media/hallikhed/hallikhed-01.jpg",
        "/media/hallikhed/hallikhed-02.jpg",
        "/media/hallikhed/hallikhed-03.jpg",
      ],
      galleryFallbacks: [
        "/media/hallikhed-1.jpg",
        "/media/hallikhed-2.jpg",
        "/media/hallikhed-1.jpg",
      ],
      clips: [
        "/media/hallikhed/hallikhed-05.mp4",
        "/media/hallikhed/hallikhed-15.mp4",
        "/media/hallikhed/hallikhed-17.mp4",
      ],
      mapEmbedUrl:
        "https://www.google.com/maps?q=17.771678,77.132308&z=16&hl=en&t=h&output=embed",
      idealFor: "Farm houses, lake-view parcels, and elevated terrain use-cases",
      areaLabel: "Approx. 150 acres",
      metrics: [
        { label: "Highway access", value: "Immediate" },
        { label: "Group savings", value: "2-3L" },
        { label: "Terrain profile", value: "Elevated" },
      ],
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
    },
  ] as Property[],
  mapStory: {
    title: "Connectivity and distance intelligence",
    subtitle:
      "Interactive map: satellite (Esri) or street map (OSM). Pins, paths, and distances use the same coordinates as the basemap — zoom and pan stay aligned. NIMZ is policy context; the shaded belt is illustrative only.",
    nodes: [
      {
        name: "Hyderabad / ORR",
        note: "Regional employment and ring-road context; indicative road distances from Buchenalli are often quoted toward ORR catchments.",
      },
      {
        name: "Zaheerabad",
        note: "Highway hub between Hyderabad and the Mumbai corridor; common staging point for site runs to Buchenalli.",
      },
      {
        name: "Buchenalli (site)",
        note: "Mumbai Highway frontage cluster — verify boundaries and access on visit.",
      },
      {
        name: "Hallikhed (site)",
        note: "Humnabad taluk / Gulbarga corridor context — pin is village-scale; verify your parcel on visit.",
      },
      {
        name: "NIMZ (policy framework)",
        note:
          "National Investment and Manufacturing Zones are policy-led industrial development programmes (land-use, incentives, phasing) — not one GPS coordinate. Our deck summarises public planning context; the shaded map belt is schematic, not a legal boundary.",
      },
    ],
    distances: [
      "10 mins to highway touch points",
      "25 mins to major township routes",
      "60-90 mins to Hyderabad growth catchments",
    ],
  },
  amenities: [
    { title: "Highway Access", description: "Fast in-out mobility for site visits and future buyers." },
    { title: "Industrial Belt", description: "MRF, Mahindra, Mungi, and pharma clusters nearby." },
    { title: "Farmhouse Potential", description: "Landscape and parcel typologies suited for lifestyle development." },
    { title: "Water and Green Zones", description: "Mogudampalli belt context supports long-term ecological value." },
  ],
  proofProjects: [
    {
      title: "Delivered reference — set 1",
      description: "Photo and video documentation from a completed layout (see below on Projects).",
      clipsPage: "/projects#delivered-finished-1",
    },
    {
      title: "Delivered reference — set 2",
      description: "Walkthrough clips from a second completed reference site.",
      clipsPage: "/projects#delivered-finished-2",
    },
  ] as ProofProject[],
  deliveredProjects: [
    {
      id: "finished-1",
      title: "Completed layout — reference set 1",
      summary:
        "Delivered farmland blocks with internal roads, parcel rhythm, and on-ground documentation from an earlier group-delivery tranche. Use as a diligence reference for how we document handover.",
      coverImage: "/media/finished-sample-1/photo-01.jpg",
      gallery: [
        "/media/finished-sample-1/photo-02.jpg",
        "/media/finished-sample-1/photo-03.jpg",
        "/media/finished-sample-1/photo-04.jpg",
      ],
      clips: ["/media/finished-sample-1/video-01.mp4", "/media/finished-sample-1/video-02.mp4"],
      highlights: [
        "Terraced parcel rhythm and visible boundaries",
        "Internal access roads and turning bays",
        "Photo + video pack for investor review",
      ],
    },
    {
      id: "finished-2",
      title: "Completed layout — reference set 2",
      summary:
        "Second reference delivery focused on walkthrough clarity: approach roads, boundary context, and layout scale. Stills are frame grabs from the same Sample 2 clips (landscape crop in the grid; full aspect in the lightbox).",
      coverImage: "/media/finished-sample-2/poster-01.jpg",
      gallery: [
        "/media/finished-sample-2/poster-02.jpg",
        "/media/finished-sample-2/poster-03.jpg",
        "/media/finished-sample-2/poster-04.jpg",
      ],
      clips: [
        "/media/finished-sample-2/video-01.mp4",
        "/media/finished-sample-2/video-02.mp4",
        "/media/finished-sample-2/video-03.mp4",
        "/media/finished-sample-2/video-04.mp4",
      ],
      clipPosters: [
        "/media/finished-sample-2/poster-01.jpg",
        "/media/finished-sample-2/poster-02.jpg",
        "/media/finished-sample-2/poster-03.jpg",
        "/media/finished-sample-2/poster-04.jpg",
      ],
      highlights: [
        "Four walkthrough clips from the same delivery standard",
        "Boundary and access emphasis for site imagination",
        "Not a live listing — reference execution quality only",
      ],
    },
  ] as DeliveredProject[],
  portfolioVisuals: [
    {
      title: "Delivered farmland blocks",
      caption: "From your finished project documentation (sample 1).",
      image: "/media/finished-sample-1/photo-01.jpg",
    },
    {
      title: "Lake-facing parcels",
      caption: "Terrain and layout context from the same delivery set.",
      image: "/media/finished-sample-1/photo-02.jpg",
    },
    {
      title: "Road-linked micro plots",
      caption: "Access and parcel rhythm from on-ground photography.",
      image: "/media/finished-sample-1/photo-03.jpg",
    },
  ],
  testimonials: [
    {
      name: "Early Group Investor",
      text: "The team gave us clarity on location quality and negotiation approach before any commitment.",
      rating: 5,
    },
    {
      name: "Farmhouse Buyer",
      text: "Site visits were structured and transparent. We could compare both locations in one day.",
      rating: 5,
    },
    {
      name: "NRI Investor",
      text: "What stood out was execution discipline and realistic guidance around returns and timelines.",
      rating: 5,
    },
  ],
  authorityBadges: [
    "35+ Years Market Experience",
    "4,000+ Acres Delivered Context",
    "Direct Group Deal Negotiation",
    "Site Visit Coordination Support",
  ],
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
