export type CompoundCategory = 'all' | 'nbr' | 'fkm' | 'ptfe' | 'other';

export interface SpecItem {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  index: number;
  compound: Exclude<CompoundCategory, 'all'>;
  searchTerms: string;
  partCode: string;
  hardness: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technicalSpecs: SpecItem[];
  importantSpecs: SpecItem[];
}

export interface InfrastructureItem {
  id: string;
  step: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ComparisonRow {
  productLine: string;
  polymer: string;
  hardness: string;
  serviceTemp: string;
  pressureStandards: string;
}

export const BRAND_ASSETS = {
  logo: '/assets/brand/logo.png',
  heroBackdrop: '/assets/brand/hero.jpg',
  // Portraits are not in the catalogue. Add them to public/assets/brand/ (portrait, 3:4,
  // at least 300 x 400 px) and set the paths below. While empty, a labelled placeholder is shown.
  founderPhoto: '', // e.g. '/assets/brand/founder.jpg'
  leadershipPhoto: '', // e.g. '/assets/brand/proprietor.jpg',
  isoCertificate: '/assets/brand/iso-certificate.jpg',
  cataloguePdf: '/assets/docs/Synat-Rubber-Products-Catalogue.pdf',
};

export const COMPOUND_FILTERS: { id: CompoundCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'nbr', label: 'Nitrile / HYCAR® / HNBR' },
  { id: 'fkm', label: 'Viton® (FKM)' },
  { id: 'ptfe', label: 'PTFE / Canvas' },
  { id: 'other', label: 'PU / Natural / HDPE' },
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
  {
    productLine: '‘O’-Rings (AS568A / ISO 3601)',
    polymer: 'NBR / FKM / EPDM',
    hardness: '90 ± 5 Shore A',
    serviceTemp: '-40°C to +121°C',
    pressureStandards: 'Parker Catalog, ±0.004"',
  },
  {
    productLine: 'Bonded Seals (SS 304 + FKM)',
    polymer: 'FKM / NBR',
    hardness: '90 ± 5 Shore A',
    serviceTemp: '-40°C to +121°C',
    pressureStandards: '10,000+ PSI, DIN 7603 / ISO 16527',
  },
  {
    productLine: 'Vee Packing Sets',
    polymer: 'NBR / Canvas / PTFE',
    hardness: '90 ± 5 Shore A',
    serviceTemp: '-40°C to +121°C',
    pressureStandards: 'Vacuum to 10,000+ PSI, ISO / NFPA',
  },
  {
    productLine: 'Back-Up Rings (Anti-Extrusion)',
    polymer: 'PTFE / PEEK',
    hardness: '90 ± 5 Shore D',
    serviceTemp: '-200°C to +260°C',
    pressureStandards: '10,000+ PSI, AS568 / ISO 3601',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    "id": "or-nbr-90",
    "index": 1,
    "compound": "nbr",
    "searchTerms": "o-rings orings nbr fkm epdm parker catalog as568 iso 3601 90 shore a static dynamic",
    "partCode": "OR-NBR-90",
    "hardness": "90 ± 5 Shore A",
    "title": "‘O’-Rings (AS568A / ISO 3601)",
    "description": "Designed per Parker Catalog in NBR, Viton® (FKM), EPDM, HNBR, and Silicone for static and dynamic sealing.",
    "image": "/assets/products/or-nbr-90.jpg",
    "imageAlt": "Black NBR O-ring lying flat on a textured grey surface",
    "technicalSpecs": [
      {
        "label": "Temp Range",
        "value": "-40°C to +121°C"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      },
      {
        "label": "Elongation at Break",
        "value": "300% min (D412)"
      },
      {
        "label": "ID Range",
        "value": "0.8mm to 7.6m+"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "OR-NBR-90"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore A"
      },
      {
        "label": "Temp Range",
        "value": "-40°C to +121°C"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      }
    ]
  },
  {
    "id": "bur-ptfe-90d",
    "index": 2,
    "compound": "ptfe",
    "searchTerms": "back-up rings backup anti-extrusion ptfe teflon peek high pressure 10000 psi",
    "partCode": "BUR-PTFE-90D",
    "hardness": "90 ± 5 Shore D",
    "title": "Back-Up Rings (Anti-Extrusion)",
    "description": "Virgin & filled PTFE (Teflon®) rings preventing O-ring extrusion under cyclic pressure above 1,500 psi.",
    "image": "/assets/products/bur-ptfe-90d.jpg",
    "imageAlt": "Flat black anti-extrusion back-up ring on a grey stone surface",
    "technicalSpecs": [
      {
        "label": "Pressure Rating",
        "value": "10,000+ PSI (690 bar)"
      },
      {
        "label": "Temp Range",
        "value": "-200°C to +260°C"
      },
      {
        "label": "Friction Coeff.",
        "value": "0.05 – 0.10"
      },
      {
        "label": "Profiles",
        "value": "Solid, Split, Spiral"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "BUR-PTFE-90D"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore D"
      },
      {
        "label": "Pressure Rating",
        "value": "10,000+ PSI (690 bar)"
      },
      {
        "label": "Temp Range",
        "value": "-200°C to +260°C"
      }
    ]
  },
  {
    "id": "hus-fkm-85",
    "index": 3,
    "compound": "fkm",
    "searchTerms": "hammer union seal fig 1502 1002 602 hnbr viton fkm sour gas h2s oil drilling manifold 15000 psi",
    "partCode": "HUS-FKM-85",
    "hardness": "NBR / HNBR / FKM",
    "title": "Hammer Union Seals",
    "description": "Lip-type seals for mud pump discharge lines, standpipe manifolds, and sour gas (H₂S) drilling service.",
    "image": "/assets/products/hus-fkm-85.jpg",
    "imageAlt": "Interlocked blue polyurethane hammer union seals on a grey surface",
    "technicalSpecs": [
      {
        "label": "Pressure Rating",
        "value": "3,000 – 15,000+ PSI"
      },
      {
        "label": "Media",
        "value": "H₂S, Mud, Frac Fluid"
      },
      {
        "label": "Reinforcement",
        "value": "Brass / SS Anti-Extrusion"
      },
      {
        "label": "Service",
        "value": "Drilling, Marine, Mining"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "HUS-FKM-85"
      },
      {
        "label": "Material / Hardness",
        "value": "NBR / HNBR / FKM"
      },
      {
        "label": "Pressure Rating",
        "value": "3,000 – 15,000+ PSI"
      },
      {
        "label": "Media",
        "value": "H₂S, Mud, Frac Fluid"
      }
    ]
  },
  {
    "id": "dmg-nbr-70",
    "index": 4,
    "compound": "nbr",
    "searchTerms": "demco seat mud gate valve nitrile buna-n abrasion drilling mud sand 70 shore a",
    "partCode": "DMG-NBR-70",
    "hardness": "70 ± 5 Shore A",
    "title": "DEMCO Seat for Mud Gate Valve",
    "description": "Abrasion-resistant Nitrile (Buna-N) resilient seats engineered for drilling mud, sand, and proppant slurries.",
    "image": "/assets/products/dmg-nbr-70.jpg",
    "imageAlt": "DEMCO mud gate valve seat with bonded elastomer insert and a smaller seat component",
    "technicalSpecs": [
      {
        "label": "Elongation",
        "value": "450% min"
      },
      {
        "label": "Application",
        "value": "Mud Pump Manifolds"
      },
      {
        "label": "Wear Resistance",
        "value": "Taber Abrasion Tested"
      },
      {
        "label": "Valve Type",
        "value": "DM / Mud Gate Valves"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "DMG-NBR-70"
      },
      {
        "label": "Material / Hardness",
        "value": "70 ± 5 Shore A"
      },
      {
        "label": "Elongation",
        "value": "450% min"
      },
      {
        "label": "Application",
        "value": "Mud Pump Manifolds"
      }
    ]
  },
  {
    "id": "bpv-fkm-85",
    "index": 5,
    "compound": "fkm",
    "searchTerms": "back pressure valve bpv seal viton fkm drill string float valve sour gas h2s co2",
    "partCode": "BPV-FKM-85",
    "hardness": "80–85 Shore A",
    "title": "Back Pressure Valve (BPV) Seals",
    "description": "Unidirectional differential-pressure seals for drill string float valves and wellhead isolation in H₂S/CO₂ service.",
    "image": "/assets/products/bpv-fkm-85.jpg",
    "imageAlt": "Metal-backed back pressure valve (BPV) seal ring on a white cloth",
    "technicalSpecs": [
      {
        "label": "Tensile (Min)",
        "value": "15.2 MPa (2,200 psi)"
      },
      {
        "label": "Elongation",
        "value": "150% min"
      },
      {
        "label": "Compound",
        "value": "Viton® (FKM) / HNBR"
      },
      {
        "label": "Application",
        "value": "Drill String & Surface Eq."
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "BPV-FKM-85"
      },
      {
        "label": "Material / Hardness",
        "value": "80–85 Shore A"
      },
      {
        "label": "Tensile (Min)",
        "value": "15.2 MPa (2,200 psi)"
      },
      {
        "label": "Elongation",
        "value": "150% min"
      }
    ]
  },
  {
    "id": "bps-afl-90",
    "index": 6,
    "compound": "fkm",
    "searchTerms": "ball plug seal frac plug bridge plug packer hnbr viton aflas 10000 psi",
    "partCode": "BPS-AFL-90",
    "hardness": "HNBR / FKM / Aflas®",
    "title": "Ball Plug Seals",
    "description": "Bubble-tight zonal isolation seals for frac plugs, bridge plugs, and packers in hydraulic fracturing completions.",
    "image": "/assets/products/bps-afl-90.jpg",
    "imageAlt": "Two black ball plug seals with brass inserts on a wooden surface",
    "technicalSpecs": [
      {
        "label": "Diff. Pressure",
        "value": "10,000+ PSI"
      },
      {
        "label": "Media",
        "value": "Amines, Brines, H₂S"
      },
      {
        "label": "Elastic Recovery",
        "value": "High-Cycle Compression"
      },
      {
        "label": "Service",
        "value": "Completions & Fracturing"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "BPS-AFL-90"
      },
      {
        "label": "Material / Hardness",
        "value": "HNBR / FKM / Aflas®"
      },
      {
        "label": "Diff. Pressure",
        "value": "10,000+ PSI"
      },
      {
        "label": "Media",
        "value": "Amines, Brines, H₂S"
      }
    ]
  },
  {
    "id": "bs-fkm-90",
    "index": 7,
    "compound": "fkm",
    "searchTerms": "bonded seals dowty washer fkm viton stainless steel 304 din 7603 iso 16527 hydraulic",
    "partCode": "BS-FKM-90",
    "hardness": "90 ± 5 Shore A",
    "title": "Bonded Seals (DIN 7603 / ISO 16527)",
    "description": "Stainless Steel 304 outer ring bonded to Viton® (FKM) elastomer for high-pressure hydraulic ports and torque-stop sealing.",
    "image": "/assets/products/bs-fkm-90.jpg",
    "imageAlt": "Four metal bonded seals with steel rings and black elastomer lips",
    "technicalSpecs": [
      {
        "label": "Pressure Rating",
        "value": "10,000+ PSI (690 bar)"
      },
      {
        "label": "Sizes",
        "value": "M3 to M100+ Metric"
      },
      {
        "label": "Leak Performance",
        "value": "Bubble-tight (ISO 16527)"
      },
      {
        "label": "Standards",
        "value": "DIN 7603 / SAE J916"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "BS-FKM-90"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore A"
      },
      {
        "label": "Pressure Rating",
        "value": "10,000+ PSI (690 bar)"
      },
      {
        "label": "Sizes",
        "value": "M3 to M100+ Metric"
      }
    ]
  },
  {
    "id": "chm-nbr-ss",
    "index": 8,
    "compound": "nbr",
    "searchTerms": "cementing head metal seal nitrile stainless steel 304 brass 10000 15000 psi slurry abrasion",
    "partCode": "CHM-NBR-SS",
    "hardness": "NBR + SS 304 / Brass",
    "title": "Cementing Head Metal Seals",
    "description": "Nitrile bonded with SS 304 or Brass for top cap and plug launching assemblies in high-density cement slurries.",
    "image": "/assets/products/chm-nbr-ss.jpg",
    "imageAlt": "Four thin black cementing head metal seal rings standing upright",
    "technicalSpecs": [
      {
        "label": "Working / Test",
        "value": "10k / 15k PSI"
      },
      {
        "label": "Service",
        "value": "Sour Service Ready"
      },
      {
        "label": "Abrasion",
        "value": "Hardened Slurry-Grade"
      },
      {
        "label": "Application",
        "value": "Casing Cementing Heads"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "CHM-NBR-SS"
      },
      {
        "label": "Material / Hardness",
        "value": "NBR + SS 304 / Brass"
      },
      {
        "label": "Working / Test",
        "value": "10k / 15k PSI"
      },
      {
        "label": "Service",
        "value": "Sour Service Ready"
      }
    ]
  },
  {
    "id": "glv-csp-fkm",
    "index": 9,
    "compound": "fkm",
    "searchTerms": "gas lift valve check seat pads viton fkm side-pocket mandrel fatigue resistance",
    "partCode": "GLV-CSP-FKM",
    "hardness": "Viton® (FKM)",
    "title": "Gas Lift Valve Check Seat Pads",
    "description": "High-cycle fatigue-resistant check pads for side-pocket mandrel gas lift valves preventing reverse gas flow.",
    "image": "/assets/products/glv-csp-fkm.jpg",
    "imageAlt": "Two black conical gas lift valve check seat pads on a white surface",
    "technicalSpecs": [
      {
        "label": "Recovery",
        "value": "Rapid Snap-Back"
      },
      {
        "label": "Mandrel",
        "value": "Side-Pocket Valves"
      },
      {
        "label": "Cycle Life",
        "value": "Anti-Slamming Compound"
      },
      {
        "label": "Media",
        "value": "Natural Gas, H₂S, CO₂"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "GLV-CSP-FKM"
      },
      {
        "label": "Material / Hardness",
        "value": "Viton® (FKM)"
      },
      {
        "label": "Recovery",
        "value": "Rapid Snap-Back"
      },
      {
        "label": "Mandrel",
        "value": "Side-Pocket Valves"
      }
    ]
  },
  {
    "id": "ccs-pu-85",
    "index": 10,
    "compound": "other",
    "searchTerms": "cleaner cones conical seals polyurethane pu pipeline pigging paraffin wax scraping",
    "partCode": "CCS-PU-85",
    "hardness": "Polyurethane (PU)",
    "title": "Cleaner Cones & Conical Seals",
    "description": "Dual-action tear-resistant PU scraping blades and pressure-energized lips for crude oil pipeline pigging.",
    "image": "/assets/products/ccs-pu-85.jpg",
    "imageAlt": "Black polyurethane cleaner cones and conical seals on a white ledge",
    "technicalSpecs": [
      {
        "label": "Application",
        "value": "Wax & Debris Removal"
      },
      {
        "label": "Property",
        "value": "High Abrasion PU"
      },
      {
        "label": "Design",
        "value": "Dual-Action Lip & Blade"
      },
      {
        "label": "Service",
        "value": "Multi-Product Pipelines"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "CCS-PU-85"
      },
      {
        "label": "Material / Hardness",
        "value": "Polyurethane (PU)"
      },
      {
        "label": "Application",
        "value": "Wax & Debris Removal"
      },
      {
        "label": "Property",
        "value": "High Abrasion PU"
      }
    ]
  },
  {
    "id": "hyc-nbr-80",
    "index": 11,
    "compound": "nbr",
    "searchTerms": "hycar seals nitrile oil fuel resistance dynamic abrasion petroleum diesel",
    "partCode": "HYC-NBR-80",
    "hardness": "HYCAR® / NBR / FKM",
    "title": "HYCAR® Seals",
    "description": "High-tensile nitrile seals formulated for petroleum oils, diesel fuel, greases, and dynamic wear resistance.",
    "image": "/assets/products/hyc-nbr-80.jpg",
    "imageAlt": "Black and blue HYCAR nitrile seals on a marble surface",
    "technicalSpecs": [
      {
        "label": "Media",
        "value": "Fuels, Oils, Greases"
      },
      {
        "label": "Duty",
        "value": "Dynamic & Abrasive"
      },
      {
        "label": "Compatibility",
        "value": "Petroleum & Silicone Oils"
      },
      {
        "label": "Alt. Compound",
        "value": "Viton® (FKM) Available"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "HYC-NBR-80"
      },
      {
        "label": "Material / Hardness",
        "value": "HYCAR® / NBR / FKM"
      },
      {
        "label": "Media",
        "value": "Fuels, Oils, Greases"
      },
      {
        "label": "Duty",
        "value": "Dynamic & Abrasive"
      }
    ]
  },
  {
    "id": "mos2-ma-fkm",
    "index": 12,
    "compound": "fkm",
    "searchTerms": "mos2 molybdenum disulfide male adapter seals api line pipe buttress npt 5000 20000 psi",
    "partCode": "MOS2-MA-FKM",
    "hardness": "MoS₂ Coated FKM",
    "title": "MoS₂ Male Adapter Seals",
    "description": "Low-friction Molybdenum Disulfide coated adapter seals for API Line Pipe, API Buttress, and NPT threads.",
    "image": "/assets/products/mos2-ma-fkm.jpg",
    "imageAlt": "Black MoS2 coated male adapter seal ring on a white surface",
    "technicalSpecs": [
      {
        "label": "Pressure Rating",
        "value": "5,000 – 20,000+ PSI"
      },
      {
        "label": "Sizes",
        "value": "1\" to 6\"+ & Custom"
      },
      {
        "label": "Thread Standards",
        "value": "API, NPT, OEM"
      },
      {
        "label": "Service",
        "value": "Sour Service Compliant"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "MOS2-MA-FKM"
      },
      {
        "label": "Material / Hardness",
        "value": "MoS₂ Coated FKM"
      },
      {
        "label": "Pressure Rating",
        "value": "5,000 – 20,000+ PSI"
      },
      {
        "label": "Sizes",
        "value": "1\" to 6\"+ & Custom"
      }
    ]
  },
  {
    "id": "odh-fkm-90",
    "index": 13,
    "compound": "fkm",
    "searchTerms": "od seal type h back pressure two-way check valve gas lift mandrel viton fkm",
    "partCode": "ODH-FKM-90",
    "hardness": "Viton® (FKM)",
    "title": "OD Seal (Type H & Two-Way Valves)",
    "description": "Bubble-tight static outer-diameter seals for Type H side-pocket mandrel gas lift and two-way check valves.",
    "image": "/assets/products/odh-fkm-90.jpg",
    "imageAlt": "Black OD seal ring for Type H check valves on a grey surface",
    "technicalSpecs": [
      {
        "label": "Sealing",
        "value": "Zero Gas Bypass"
      },
      {
        "label": "Durability",
        "value": "Run-In Erosion Safe"
      },
      {
        "label": "Mandrel Fit",
        "value": "All Type H Gas Lift"
      },
      {
        "label": "Fluids",
        "value": "Wellbore Gas & Brine"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "ODH-FKM-90"
      },
      {
        "label": "Material / Hardness",
        "value": "Viton® (FKM)"
      },
      {
        "label": "Sealing",
        "value": "Zero Gas Bypass"
      },
      {
        "label": "Durability",
        "value": "Run-In Erosion Safe"
      }
    ]
  },
  {
    "id": "bop-api16a",
    "index": 14,
    "compound": "fkm",
    "searchTerms": "blow out preventer bop outer seals api 16a 5000 10000 15000 20000 psi sour gas h2s",
    "partCode": "BOP-API16A",
    "hardness": "FKM / HNBR",
    "title": "Blow Out Preventer (BOP) Seals",
    "description": "Primary well-control outer seals engineered for API 16A BOP pressure ratings in onshore and offshore rigs.",
    "image": "/assets/products/bop-api16a.jpg",
    "imageAlt": "Black horseshoe-shaped blow out preventer (BOP) outer seal on a white surface",
    "technicalSpecs": [
      {
        "label": "API 16A Rating",
        "value": "5,000 – 20,000 PSI"
      },
      {
        "label": "Media",
        "value": "H₂S, CO₂, OBM Mud"
      },
      {
        "label": "Equipment",
        "value": "Drilling & Workover Rigs"
      },
      {
        "label": "Standard",
        "value": "API 16A Well Control"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "BOP-API16A"
      },
      {
        "label": "Material / Hardness",
        "value": "FKM / HNBR"
      },
      {
        "label": "API 16A Rating",
        "value": "5,000 – 20,000 PSI"
      },
      {
        "label": "Media",
        "value": "H₂S, CO₂, OBM Mud"
      }
    ]
  },
  {
    "id": "ptfe-bsh-01",
    "index": 15,
    "compound": "ptfe",
    "searchTerms": "ptfe polytetrafluoroethylene bushings seals teflon self-lubricating actuator chemical",
    "partCode": "PTFE-BSH-01",
    "hardness": "Virgin / Filled PTFE",
    "title": "PTFE Bushings & Components",
    "description": "Self-lubricating, chemically inert PTFE bushings for valve actuators, BOPs, and Christmas tree assemblies.",
    "image": "/assets/products/ptfe-bsh-01.jpg",
    "imageAlt": "White PTFE bushing on a wooden surface",
    "technicalSpecs": [
      {
        "label": "Friction",
        "value": "Oil-Free Low Coeff."
      },
      {
        "label": "Resistance",
        "value": "Universal Chemical"
      },
      {
        "label": "Temp Range",
        "value": "-200°C to +260°C"
      },
      {
        "label": "Industries",
        "value": "Oil & Gas, Chemical"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "PTFE-BSH-01"
      },
      {
        "label": "Material / Hardness",
        "value": "Virgin / Filled PTFE"
      },
      {
        "label": "Friction",
        "value": "Oil-Free Low Coeff."
      },
      {
        "label": "Resistance",
        "value": "Universal Chemical"
      }
    ]
  },
  {
    "id": "svd-nbr-70",
    "index": 16,
    "compound": "nbr",
    "searchTerms": "solenoid valve diaphragms nbr epdm fkm pneumatic actuation water treatment automation",
    "partCode": "SVD-NBR-70",
    "hardness": "NBR / EPDM / FKM",
    "title": "Solenoid Valve Diaphragms",
    "description": "Responsive flexing diaphragms built for millions of actuation cycles with bubble-tight valve seat sealing.",
    "image": "/assets/products/svd-nbr-70.jpg",
    "imageAlt": "Black solenoid valve diaphragm on a pale green surface",
    "technicalSpecs": [
      {
        "label": "Actuation",
        "value": "Multi-Million Cycles"
      },
      {
        "label": "Use",
        "value": "Pneumatic & Process"
      },
      {
        "label": "Seal Type",
        "value": "Zero Internal Leakage"
      },
      {
        "label": "Industries",
        "value": "Automation & Water"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "SVD-NBR-70"
      },
      {
        "label": "Material / Hardness",
        "value": "NBR / EPDM / FKM"
      },
      {
        "label": "Actuation",
        "value": "Multi-Million Cycles"
      },
      {
        "label": "Use",
        "value": "Pneumatic & Process"
      }
    ]
  },
  {
    "id": "scb-nr-60",
    "index": 17,
    "compound": "other",
    "searchTerms": "shock cushion rubber bushes natural rubber vibration damping suspension engine mounts",
    "partCode": "SCB-NR-60",
    "hardness": "Natural Rubber (NR)",
    "title": "Shock Cushion Rubber Bushes",
    "description": "Vibration-isolating and impact-absorbing bushes accommodating static and dynamic misalignment in heavy machinery.",
    "image": "/assets/products/scb-nr-60.jpg",
    "imageAlt": "Four black cylindrical shock cushion rubber bushes",
    "technicalSpecs": [
      {
        "label": "Function",
        "value": "Shock & Noise Damp."
      },
      {
        "label": "Sectors",
        "value": "Auto, Aero, Plant"
      },
      {
        "label": "Misalignment",
        "value": "Static & Dynamic Comp."
      },
      {
        "label": "Mounting",
        "value": "Engine & Control Arms"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "SCB-NR-60"
      },
      {
        "label": "Material / Hardness",
        "value": "Natural Rubber (NR)"
      },
      {
        "label": "Function",
        "value": "Shock & Noise Damp."
      },
      {
        "label": "Sectors",
        "value": "Auto, Aero, Plant"
      }
    ]
  },
  {
    "id": "stm-pu-90",
    "index": 18,
    "compound": "other",
    "searchTerms": "stem seals polyurethane u-cups v-rings spring energized demco wkm cameron shaffer mud valve",
    "partCode": "STM-PU-90",
    "hardness": "PU / PTFE / FKM",
    "title": "Stem Seals",
    "description": "U-Cups, V-Rings, and spring-energized stem seals for Demco, WKM, Cameron, and Shaffer mud & BOP valves.",
    "image": "/assets/products/stm-pu-90.jpg",
    "imageAlt": "Stacked black stem seal set on a stone surface",
    "technicalSpecs": [
      {
        "label": "Profiles",
        "value": "U-Cups, V-Rings, Wipers"
      },
      {
        "label": "Compatible",
        "value": "Manual & Hyd. Valves"
      },
      {
        "label": "OEM Fit",
        "value": "Demco, WKM, Cameron"
      },
      {
        "label": "Service",
        "value": "Rig Mud & Desanders"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "STM-PU-90"
      },
      {
        "label": "Material / Hardness",
        "value": "PU / PTFE / FKM"
      },
      {
        "label": "Profiles",
        "value": "U-Cups, V-Rings, Wipers"
      },
      {
        "label": "Compatible",
        "value": "Manual & Hyd. Valves"
      }
    ]
  },
  {
    "id": "eue-hdpe-01",
    "index": 19,
    "compound": "other",
    "searchTerms": "eue thread protectors hdpe tubing casing drill pipe impact protection oilfield",
    "partCode": "EUE-HDPE-01",
    "hardness": "Heavy-Duty HDPE",
    "title": "EUE Thread Protectors",
    "description": "Impact-resistant thread guards preventing nicks, galling, and moisture ingress on production tubing and casing.",
    "image": "/assets/products/eue-hdpe-01.jpg",
    "imageAlt": "Black EUE thread protector strip on a white surface",
    "technicalSpecs": [
      {
        "label": "Protection",
        "value": "Impact & Sand Seal"
      },
      {
        "label": "Reuse",
        "value": "Multi-Trip Rated"
      },
      {
        "label": "Tubulars",
        "value": "Tubing, Casing, Drill Pipe"
      },
      {
        "label": "Service",
        "value": "Transport & Rig Yard"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "EUE-HDPE-01"
      },
      {
        "label": "Material / Hardness",
        "value": "Heavy-Duty HDPE"
      },
      {
        "label": "Protection",
        "value": "Impact & Sand Seal"
      },
      {
        "label": "Reuse",
        "value": "Multi-Trip Rated"
      }
    ]
  },
  {
    "id": "vp-nbr-90",
    "index": 20,
    "compound": "ptfe",
    "searchTerms": "vee packing sets chevron seals hydraulic piston rod nbr fkm canvas fabric ptfe",
    "partCode": "VP-NBR-90",
    "hardness": "90 ± 5 Shore A",
    "title": "Vee Packing Sets (Chevron Seals)",
    "description": "Multi-lip chevron stacks with male and female adapters in NBR, FKM, Canvas Fabric, and PTFE Composite.",
    "image": "/assets/products/vp-nbr-90.jpg",
    "imageAlt": "Split black vee packing chevron rings on a dark stone surface",
    "technicalSpecs": [
      {
        "label": "Pressure Rating",
        "value": "Vacuum to 10,000+ PSI"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      },
      {
        "label": "Tear Resistance",
        "value": "100 PLI (17.5 kN/m)"
      },
      {
        "label": "Standards",
        "value": "ISO / NFPA / JIC"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "VP-NBR-90"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore A"
      },
      {
        "label": "Pressure Rating",
        "value": "Vacuum to 10,000+ PSI"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      }
    ]
  },
  {
    "id": "glv-vp-90",
    "index": 21,
    "compound": "nbr",
    "searchTerms": "gas lift valve vee-packing sets nitrile canvas fabric methane co2 n2 h2s 90 shore a",
    "partCode": "GLV-VP-90",
    "hardness": "90 ± 5 Shore A",
    "title": "Gas Lift Valve Vee-Packing Sets",
    "description": "Pressure-energized Nitrile & Canvas Fabric chevron stacks containing methane, CO₂, N₂, and H₂S with zero bypass.",
    "image": "/assets/products/glv-vp-90.jpg",
    "imageAlt": "Gas lift valve vee-packing stack beside a nested metal packing set",
    "technicalSpecs": [
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      },
      {
        "label": "Tear (Min)",
        "value": "100 PLI (17.5 kN/m)"
      },
      {
        "label": "Elongation",
        "value": "300% min"
      },
      {
        "label": "Compression Set",
        "value": "20% max @ 70°C"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "GLV-VP-90"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore A"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      },
      {
        "label": "Tear (Min)",
        "value": "100 PLI (17.5 kN/m)"
      }
    ]
  },
  {
    "id": "wh-or-api6a",
    "index": 22,
    "compound": "fkm",
    "searchTerms": "wellhead o-rings api 6a 2000 20000 psi nbr viton fkm sour gas h2s co2 90 shore a",
    "partCode": "WH-OR-API6A",
    "hardness": "90 ± 5 Shore A",
    "title": "Wellhead ‘O’-Rings (API 6A)",
    "description": "High-durometer NBR & Viton® (FKM) wellhead O-rings built for API 6A pressure containment in sour gas and brines.",
    "image": "/assets/products/wh-or-api6a.jpg",
    "imageAlt": "Large black wellhead O-ring standing upright on a wooden shelf",
    "technicalSpecs": [
      {
        "label": "API 6A Rating",
        "value": "2,000 – 20,000 PSI"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      },
      {
        "label": "Tear (Min)",
        "value": "100 PLI (17.5 kN/m)"
      },
      {
        "label": "Compression Set",
        "value": "20% max @ 70°C"
      }
    ],
    "importantSpecs": [
      {
        "label": "Part Code",
        "value": "WH-OR-API6A"
      },
      {
        "label": "Material / Hardness",
        "value": "90 ± 5 Shore A"
      },
      {
        "label": "API 6A Rating",
        "value": "2,000 – 20,000 PSI"
      },
      {
        "label": "Tensile (Min)",
        "value": "17.2 MPa (2,500 psi)"
      }
    ]
  }
];

export const COMPANIES_SUPPLIED: string[] = [
  "Parveen Industries Pvt. Ltd.",
  "Dynamic Flow Products Pvt. Ltd.",
  "General Imsubs Pvt. Ltd.",
  "Unique Die Casting Products Pvt. Ltd.",
  "Seshsayi Food Pvt. Ltd.",
  "Scube Industries Pvt. Ltd.",
  "United Drilling Tools Ltd. (NSEZ)",
  "Kanchan Enterprise Pvt. Ltd.",
  "Sunita Polymer Industries Pvt. Ltd.",
  "Valtec Engineering Works Pvt. Ltd.",
  "Leakproof Pvt. Ltd."
];

export const INFRASTRUCTURE_UNITS: InfrastructureItem[] = [
  {
    "id": "machine-1",
    "step": "01 • COMPOUNDING",
    "title": "Two-Roll Mixing Mill",
    "description": "In-house mastication and homogeneous compounding of NBR, Viton® (FKM), HNBR, and EPDM stocks.",
    "image": "/assets/infrastructure/two-roll-mixing-mill.jpg",
    "imageAlt": "Two-Roll Rubber Mixing Mill at Synat Rubber Products Vasai plant"
  },
  {
    "id": "machine-2",
    "step": "02 • MOLDING LINE",
    "title": "Hydraulic Molding Presses",
    "description": "Multi-station compression and transfer presses for O-rings, Vee-packings, bonded seals, and custom parts.",
    "image": "/assets/infrastructure/hydraulic-molding-presses.jpg",
    "imageAlt": "Hydraulic Compression Molding Presses at Synat Rubber Products"
  },
  {
    "id": "machine-3",
    "step": "03 • FINISHING",
    "title": "Deflashing & Finishing Unit",
    "description": "Precision trimming, edge grinding, and surface finishing for flash-free sealing lips and tight tolerances.",
    "image": "/assets/infrastructure/deflashing-finishing-unit.jpg",
    "imageAlt": "Precision Deflashing and Finishing Grinder at Synat Rubber Products"
  },
  {
    "id": "machine-4",
    "step": "04 • THERMAL UTILITY",
    "title": "Process Cooling Tower",
    "description": "Dedicated closed-loop cooling supporting hydraulic press oil temperature and continuous molding cycles.",
    "image": "/assets/infrastructure/process-cooling-tower.jpg",
    "imageAlt": "Industrial Process Water Cooling Tower at Synat Rubber Products"
  },
  {
    "id": "machine-5",
    "step": "05 • AUTOMATION",
    "title": "Process Control Panel",
    "description": "Centralized power distribution and digital temperature-time regulation across curing and molding stations.",
    "image": "/assets/infrastructure/process-control-panel.jpg",
    "imageAlt": "Main Electrical and Process Control Panel at Synat Rubber Products"
  },
  {
    "id": "machine-6",
    "step": "06 • FORMULATION",
    "title": "Batching & Weighing Desk",
    "description": "Precision-weighed curatives, fillers, and polymers for repeatable Shore A hardness and tensile specs.",
    "image": "/assets/infrastructure/batching-weighing-desk.jpg",
    "imageAlt": "Compound Batching and Digital Weighing Station at Synat Rubber Products"
  },
  {
    "id": "machine-7",
    "step": "07 • TOOLING",
    "title": "Die & Mold Library",
    "description": "Catalogued AS568, ISO 3601, API, and custom OEM tooling ready for rapid production turnaround.",
    "image": "/assets/infrastructure/die-mold-library.jpg",
    "imageAlt": "Precision Die and Mold Inventory Rack at Synat Rubber Products"
  },
  {
    "id": "machine-8",
    "step": "08 • POST-CURING",
    "title": "Post-Curing Oven",
    "description": "Temperature-controlled post-curing chamber stabilizing FKM, HNBR, and Silicone for low compression set.",
    "image": "/assets/infrastructure/post-curing-oven.jpg",
    "imageAlt": "Post-Curing Oven and Tooling Bay at Synat Rubber Products"
  }
];

export const QUALITY_PILLARS = [
  {
    number: '01',
    kicker: 'Proven Quality',
    title: 'Strict Material Control',
    description:
      'Every product is compounded with top-grade NBR, Viton® (FKM), EPDM, HNBR, and PTFE under ISO 9001:2015 procedures.',
  },
  {
    number: '02',
    kicker: 'Industry Expertise',
    title: '50 Years in Oil & Gas',
    description:
      'Deep domain experience in Oil and Gas products, General purpose rubber products, PTFE Products.',
  },
  {
    number: '03',
    kicker: 'Custom Solutions',
    title: 'Tailor-Made Tooling',
    description:
      'All ‘O’-rings designed per Parker Catalog alongside custom-molded shapes, bonded metal-elastomer seals, and OEM replacements.',
  },
  {
    number: '04',
    kicker: 'Reliable & On-Time',
    title: 'Scheduled OEM Delivery',
    description:
      'Batch-inspected tolerances (±0.004" per AS568) and dependable dispatch schedules that keep plant operations moving.',
  },
];

export const CONTACT_INFO = {
  email: 'synat_rubber@rediffmail.com',
  phones: ['+91-9892926678', '+91-9892262939'],
  address: 'B/5 Major Industrial Estate, Naikpada, Waliv, Vasai (E), Palghar, Thane – 401 208, MH, India',
  linkedinUrl:
    'https://www.linkedin.com/in/vishal-mehta-2830b548?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  isoValidity: '19/01/2024 – 18/01/2027',
};
