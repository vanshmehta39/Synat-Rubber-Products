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
  "logo": "https://lh3.googleusercontent.com/aida/ALJJyrB4YDgE7n97P3IhUnfvdhlnnSJ_SBK6P4C7v21KvPX3oomhqurCPiszPUSD8F3PaMq-EcH84r8KiJsHmuuMPuUaWJdgMkEHp8AZP_6vT48-hiqxeQ6ehfHvmj_z8V5cv4M75wWF3ZKyttCEkyOjULM-Llz7ZlwpmZLYFq-MOmIyXnQgVbWnAoYXMNicAv8dPStxloiJ2Ukpmbb-oKfgxn4cEDTklTJ4FSW6D6mwF5aHR-uc1A",
  "heroBackdrop": "https://lh3.googleusercontent.com/aida/ALJJyrD-A4AV5zkD4NR4H2LcBH1AJj7kZFwfKy4GyZ84xu1T0L4ky83e7gHwQKUo2Ye26gq_Kk7qzvT2YjLiRl8ZXP3Qc-e5yWooEqE9e0cGWxD7-V1Pw-7QYu-7dKmdYCcFtSyniQ7sBA1LFonYb5Y41fzoAfBRTZ8Q9RPjDk2UVrQCUdbln4ISXxqMTISYDHOCRVulvmHxR44cHDazGbuyb1zOLYmdve8jLcJrQuVW0vWTClbCN0lPxfZFCfCx6gL1S90_rA",
  "leadershipPhoto": "https://lh3.googleusercontent.com/aida/ALJJyrAnTBtGg327MWCwJtg8EZ7Z_uS3ENfbkIygY-OIqFDJaJ96OZ1GCn-NaHZ5jnDHHWAxC2-KESQnFvcyHclcxFoiixfBXr-wyTtAODkSVapOiJ4QNpmkQhiPqheN2dcJHn7gC-GVsVqsUfy6XZEqzdssE6fQsDNufsbuH9GRnYyBRuQ52KZNfY-Lj4HGXQzsF5cAFsotXWTTdOX1ahuIkmiZYE1qhyF4ZONYGL70_3-AD60V6bd9H2omKek",
  "isoCertificate": "https://lh3.googleusercontent.com/aida/ALJJyrDWh1csPASU-oQkMcLI1dv-JHCJZhUew3kH-NymtQpQZjfrgw75NQX7rn_MGhNs-Vzj_tAWKlmIPa80ZTNgDGyrJhkZm3V8n7J3E7X9u0CmozR_QNXta1Ws2nr-NYYPt4Du7XKpfocg9D3f0Vz7Our2xm4SzcCXrGawlCf50S2PQhrSxKB67koRHaaQEakN4leNt9yQgUcVmfIyF6rvNyC-_vyGNWWe2RoUnTnre4OIUxx-pmQvn3Qh"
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrATyuImQ_bVeqnsTXga5Nh3-ohd-FK_t-VWpjPmRe7GE4Wyq42_AeCi0rMFKEFvyU5gymTl7M5y320OPDX7rWhcSHdItGbFtTKk1ybokEAMMzMawaqx0uwY583fyCW0UN-ThQzhQvENV_AlABP9QsUj0nRMc_9za52eWAiPA3d9kkWPT_9sy9h4XsOgmQ6nZ45FNOq_sxuXcfUjH_LMg0g6xIYx5d2N9hrPJ7JqRBwnodZL2g",
    "imageAlt": "Precision molded AS568A and ISO 3601 rubber O-rings from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAYY5sjkcj9RSoQaT3twQz_MRGAqQ3hnAm5NYnnH9T0Ejclq8mtJTHiSBcF0z3H5G_fN6Yor18TliqbeVL6KDv4lOB2iv57ziny6PHzpaWjQ_FAPdGWup4YW6CQQy5WD0N6SlQqubkWABgNvRaKItQCA5hMWzfGjTp_xQPxqyHNyo07hwNU0Tyg7fcmBW2ln08os4BdaMIKkWSSboTYhInMvnN8IC4fJOWRbLhiReM02ptmmjtouqzZrnw",
    "imageAlt": "PTFE and PEEK anti-extrusion Back-Up Rings from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrA8Sg-5ASzeZI2MJuu0TtsAIKDM1273dEim4y3nULgfuMLOvM3NYTEopoYNVbIVqso6FsLVIgbROEg7P0L4cKbPC6ZrFAFCqeKkRaQELbtWqqd8j8SVhpipabGcQENpLm0blhbCyY00kXZG5_19wEQl5mKesSYMk0XYR6T7EATEqocuwYL-3FdP95azL4cClyZ3SUis872KLNl1W8yJEbNKe2RDPdsCvxxhJhMn1G0pLvELqzm-DSistS4",
    "imageAlt": "High-pressure Hammer Union Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAxHFVsaI1PK_sqS5w-IXU_H8HgBu5bbKJY6HWH8h_UkHkBrawPLg1QdCsyU3PA2iqeJHKrKaNhCqBqHSjGmhrNvOrEzeIVonguxOMYI33TtzS2iCRS18dPdos8XMgFtMN4DTgJqj65g8t50mRk-WZx1ctYY5etYmTpSjgYd1nCJu27wRsFjSXR1wDqhZC_aKj_jygP5s5GeaGk6MdAUZCWT2GhRMsBkFhR8W-7HPQFBYUtVbi3XJTA",
    "imageAlt": "DEMCO Mud Gate Valve Seat from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBc2v53jaafEIF1N7OZT00iT-YJt6yUOMLkRC-t0i2JwbHMcWTU9yYGFQ--RwQBCCsDj7cDdsdPGV8VGzx5NL78d86ekLcvm7_AFdqXop6smVeNo-o626Hb8KIPE3jszTx62onL6-h9Ki4hxKoqQJhr2KbU_hE2DqC58U-vdbqGBxShzmKtCCgf-LYx7U5sQY-jJGx0v1Y7Kh5wKP7foN45K3OA3L_4-jQ86iybnupW-eTxIx6u",
    "imageAlt": "Back Pressure Valve (BPV) Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrClzibJlMsEcfokD2CVju6l_fiS1mV9xDPNB2nAeOKO9t1t8pWj3An929G_rPC3SJ6mlZNbrRObUuzaqZkGAIh5xNVq6Wj0KYxWi3fHKfCegolcOeEfTb6bJa0POaHi1vJuZIVpG4l-kcKhTCB3FWLdzXuIX9svmKueXYRAo9ozFEce6MrXVbFepFLOgBJPYq635OTC86gLwoaUUNV_RjlJG0BcLAhhddhR-DNY6DlJKNq5SXWucg",
    "imageAlt": "High-pressure Ball Plug Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBdUZuBBpBmHlzjvdxrDU0iTUuWYgjqUsz0QI5KF52tHnadLcvTjmznoSWTsW0yJP3TlUwjQFhl-Dap3tDqFpbl2k7aAsGULTAq_I--2WkMqcxkwB36zqcyKECxjL_QGx8-f3kH58B3PodkLPhv3DfpTpUb_47F3LvMoW2aiJ0zrDxVlq9OxPRkWPxTrUseePDZ7eyilUZZcGV_DQK2wOMgyzvAAS_yshfPIZ8d1SfMtfNca9yJqTaDmUE",
    "imageAlt": "Metal-bonded elastomeric seals and washers from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAAZCVnnxEuYibkvh3qKlJ_YJPH28qGIvJq0K7ZLsbN2o0J3pmAP8_QRJDWE9pM4mhVvH8UNEczjwlnsWMSBbsqsmCSJ0hDHwg7e3DgHxdV7D4EpfR5pRPVByD8suGYXPwWkQFXiS5h7RHoHv-uugDPJK5XDKrTH1praIbY6dho7vtAtb7LiZhNqwlkp1Oy8mfIBJGRRuAqNBY9ZkpyaCMj2dnVzIUVsCbdXveFnL6TpRaTlCvHyFJdsbp_zQ",
    "imageAlt": "Cementing Head Metal Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDLBx3zn9C-XCTp8A1kW6falW9o_ksNA2I1B_ZiLIx4iK8rUqFOlzuGMSf3VBCd9yMKKYovv5u3JfAPNIAr4HsE4ZTEcHWSVURjkhAgMZMbAgPsqkFypovapE7y-_99FJoOe91hxtoCmpaHCZrGhm5-oxKtewhd5xgHKSBWwHK_p_HBm-E3Bp64HPHhhUjLm7xmeAKrd_x99JkOL4TnNjX82flN4I_wUubpj4sy5y2fqUDhiGwXLQqAkFo",
    "imageAlt": "Gas Lift Valve Check Seat Pads from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrABvzKbbp1bkKS_AiIML2_-3WkOG-9DDLTKwgh-r4unRpUOvW4pRT_QHxQW3Qsb66r90h6WmMl7H6vW7cSLERYwMUuppcL20OxzX0DrQMTmr_oF3oRRpDkKIqIt9jq1GFeorVlW--eC5lTTVK6gBraGrR5_uTtGJYtOq1o4VmRbMoIloZo9HyPqLOlz4TKtZVL5KaOjjhudhI0IlHoUogCCPV3Yjdmdelc3xw6P7Y_DQcSGZs4aiQQDOMBl",
    "imageAlt": "Polyurethane Cleaner Cones and Conical Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBhCzKH67dIZwCpbMF1X3iDy_9uiyxq2a71kcEyrari7nePfvKouoGApyjWEy7Blk9eOh22oJjEyH6vofalCjkEOBhcgAVcLAc8mwFERl9MONACGrWkbKdFiuhRp6USRcDOPpSfibiXkHEulzRJdrM6szh8GgvRSods8HYrABZkrh5NQjXt1NcpxgZLa2iByBiKSJMMR-xOiVvLzAaYUPJGqk6XJEGW77YouAeDQSaUr5rMT-R_RlmA",
    "imageAlt": "HYCAR® Nitrile Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCRxRte_bAhC6yV-Oy7zSZ1rJwsRkCoTnNZyJS3EGHy41v3HUDj8ak6iNsCEDY0xnN3CtnP_aQBw_H5q1S8S1PkGASYMN4OESmCtz3rGMeUbjHEbjrhcTD6qkiLVqZyJY2e0VK4gSwZ1mrbWDC7C82_eZvj4ogKmm0LZneZpoG-vGR2OdWO5ZqifSKViGE-QNC5ooDUVkhkSuGjKo4o_2nsy_mCuM5I0DH-NrjeI4KxZTuMgRDGp4wtWM4",
    "imageAlt": "MoS2 Male Adapter Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAgngIMDUtMGAAqeBFEOmZDvTKuxna9gsL-nhal6hMaXJcg5e7M2cQjXL72NQy7Okj4XAb1Xk1j7Z-tGjt9te-t3ZQhFhAgrUYaH7cRJRTY-95RO8mFsS9caix7tVD-BbHKydvKWQrL3nc3CONx_8RSh4hfGIvCKTQXxLRy4T1wtSfl_I6wMlJiZetv_Qrgt2vrkOqklZMcOVS1YvC6sk844aAAu9tmy-PJd7AxpIVSkepmrcUN75XOat56lA",
    "imageAlt": "OD Seal for Type H Back Pressure and Two-Way Check Valves from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBc7DUqUkN06w_Z_Ajf2gGIH88Jig7GhDUgRKPc-aVWH1-9gJ8vU4G8Yl7gz4lKeNx1feMBO3R7KN77kEE21GyePIWWjuc3hnMbEerg32M1CWvk7CimUF_CfsZkT8ud5Klsr_WsjgHEQauFHvignPPMYTC0L7ABnVW0kkKGcYXmTVC6EttDglsFk7rD_jxyJ3q0cwQj6c7qWGCsNCT1qkey5lUjx-0PmHT9afHQtvJgp4kNO_BM",
    "imageAlt": "Blow Out Preventer (BOP) Outer Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrD6NuBVy4lQXqQcuKdpR6TOqbRXw7C53INU9sCnw66Ysu6ZE7XhpLtR7isbbYbSK68704FMtu5yCYW4oQhjrU4TDBJPxXGeavknWVPy8RFd-3H7fZS4TS64spygaFQSBVCvzCv7_lulTbo7f6DC484r1JklAjPfiuCqS-FYf_AyMWuSfXMKaI7vZy9joLOC0LdsWxPLVjLMCpTI0FaWweww6e0RlCW_11xBUGfKAJHh0uNumsJVZeU",
    "imageAlt": "PTFE Bushings and Seals from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrC6I9NHx6KKQ0x2BJJTtKvAqTmhMzvpeLeuwffo7NFze5GAHATF5vSLA7JmrPkCxHhkIYd7Z-i-5qyzOHPbdmttxU4wrlIA9WV8MknO7l37eONb1VrLVest1w8pj6g97a78iKk_NzwvtOrQDtkMi7a-NNX8uDGzxQ8EExQWWyHQ55qqE3QykWs45EIcy72uQfHhltDMedovLi7IXRODP8ldcTgM-6quqA-z42UV3YqarAzAxfYssb3dX32RkUYY2Q",
    "imageAlt": "Solenoid Valve Diaphragms from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDGbvkCi-ZQ6Ua4sBrhc-IEWwtvPTrW6dZkR9tJEHgGSoxfTTV7QIir-R0Rlvs76ypOfLABQX1HgjjKiYmhaIY2y_rNjoxjHPDtdFc0HGcqbta0FAH-Den25uS3wckSPPAxug-JJ7hmdtx3fh9V1ArMXcDUClgZE0vcV1lfD7MiJZR9-01CIVcvoomLKBUzkJsH4r5YSJT4cWv8hAY4GXq3q1Exti1cuCM-HdGe5Id7ygB93SBatUDvksAK",
    "imageAlt": "Shock Cushion Rubber Bushes from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAjrIzvkZN0tnUqJr_Jc7AFGYScXunv_qb0fvynVSVGY8j2O2RUXSARplzAnaVdnVUi9BspzzGlpd0N7oc5GZiKaMV7i1ShekBJj5UkkfN8XF5FOl22MxflVnKrmlf35ahbgrFcjkmDyJZweXSjxmsVCL1GVigbYjx7s5Kl6waLrS2wxIRN26GMDE3Tgu4eQfLNQE8rPZslBndB0paHb4dMWVHRXqlg6qXvyDpSRq4-1aL9mVQ4YBG2",
    "imageAlt": "Stem Seals for mud gate and BOP valves from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBihOjUbkFwqm3Liy_K3Fh9bxKplHx7fUipjPr9HhbwWIfVE69K8mu4vdIk0aGAbNeg6yiFrpoqoEMiEcls0qdRl9pupymCir6asBtUq893qh0lohoRJZg-nQdZb0DcztiDaeHCu7Mf4lznM_RETvpp6ycFAsy8FrsyZPXjSHGLAEKdN9FFOx6n0n5L6fDWem6VOPi769ll1eDAyCDEJO1VkW8A2QApd7FneQyoEHmxuC9zXJ88VSxp",
    "imageAlt": "EUE Thread Protectors from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBrEGQfqyIa3jlsLb76twKCCQalYH9XkuFKMjAiBx6eq3_4ST_NplNpQL66JH4GgXG2x0nQGfNchDQnsNzbTSh2fOB418_nebcq31r_YvqMMmlqaBfrmCFP_hz7PlTc9xA24RNydTpQmuAP-zWyyAO3L_lkoKN_GXFCqHYL3kS-c3AnIyumdC596eyjoz1gLEYTXAaxUFuNq--d2L6YrTt6wjnRvsqHU3B-pLGgNUfTDP7cAUqOOSTiMg",
    "imageAlt": "Stacked chevron Vee Packing sets for hydraulic cylinders from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDDot5CBqCf0CmYzQhqR-aWfhhC-CIzj6GGl3i1yZcrN-1i5fkH-UyDEJkbSVKmxmbQLeQmnvhdn1XQ-lQu3a4XsrA3tQi8CYJr3aAoBC9f691DHsOl_BYW-MYIHNjY2kzpOem98iPDf44qU-sUMHWDzp8AABcznrWCdToe2opOsD0O80744VRQxRVsuaM8HtLizuygZN4vb6W2lY2jk7yh6hgUMX5vKdBFGOtRSQQ3NtR6hR2QM9U0DXw",
    "imageAlt": "Gas Lift Valve Vee-Packing Sets from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAd_rvlRneywDLC0lFrtzG_hdNGRfLfP3DJHJ0VwdJTIWK2d7MuD-FqJzEI8fCxUZYRQTNgq_t-4ADn__w29d8BTlkl8t8wOHIMV6AH10pvEqZprxoXUfkOW7knlsTVXV50PNu8Q5H_hhaCTxhzTI_KBUF4uw12tsP593dQVwtgIennVq74ni9xeawrM154wFPG6xnlNZv_Icc6nAgWirtm2SR_nrjaTiCYuw7UrObgqzYe-_wWSQZoLvJdCkY",
    "imageAlt": "API 6A Wellhead O-Rings from Synat catalogue",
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
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrC9MArQL_WrPk4np_CgJLlbCG2z2e15ldmoCG8GW6usByeLFYO7ZzE8Cnyogj7AdqAvfGZVSIh6ag-BVtbtfvBYkO6mbW4xegtkJyIzmM7ULH1cuS6U806eQO67-9l22isUYepApqzsCGQbeBlqk23_Cdlh48VAmm61xmnaB9JQu9G1ToYjU8D9x9jPftiVdTMaAsy-Q_DGHaQ25Ti5izMGow3byRpt1deQwpn9iQ041oarzRf-sXF_939yvw",
    "imageAlt": "Two-Roll Rubber Mixing Mill at Synat Rubber Products Vasai plant"
  },
  {
    "id": "machine-2",
    "step": "02 • MOLDING LINE",
    "title": "Hydraulic Molding Presses",
    "description": "Multi-station compression and transfer presses for O-rings, Vee-packings, bonded seals, and custom parts.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCwczIRyKP3atKbbdqDssgEXhIT3LNcMk4SsIKs0EahBPQHGPuXYrbwZTkfxt_2okbMLln5k7UsttJkI3Fi_O7OUZZizqTjfWGCiHSVaw4BX6FZYMDyyAh4dQd5Av2IZAR5xblBkwa8uSTTwUtwl8OxiHK-1ZCltSjNlNcKhiJGpUXxyzFXBykfKVyD0Q_er65PufNHdRZ42XrPV0ucmCP5VUTBY7TZNt2W7fJUr1_CyHkcq8vHWpL5LDMc1n9fuhta",
    "imageAlt": "Hydraulic Compression Molding Presses at Synat Rubber Products"
  },
  {
    "id": "machine-3",
    "step": "03 • FINISHING",
    "title": "Deflashing & Finishing Unit",
    "description": "Precision trimming, edge grinding, and surface finishing for flash-free sealing lips and tight tolerances.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBNv3l5JLOyIINt9_D1C_kcCBFXLKp-yWrl9rPEn2RLXMS48rM88l3uH7h4CdLjsjLS4kyMSbCyf2K8Sj0PSlJcxtxofIO8a1QoiwToZZ3U4wS8ALYSGAHbFzbXaJK32CPUUfnKvL_ZaDLskERn5sNZGEpcfwhcJMfTSfA7QPEmcq2FEomWKDeIYwqfmt7y2SxeEgYi8YuIqj3znX67iFk1gsr747ZLuKN57tr8pRv7XO_IktP8nCwfYF1b_FzeeYSkuLw",
    "imageAlt": "Precision Deflashing and Finishing Grinder at Synat Rubber Products"
  },
  {
    "id": "machine-4",
    "step": "04 • THERMAL UTILITY",
    "title": "Process Cooling Tower",
    "description": "Dedicated closed-loop cooling supporting hydraulic press oil temperature and continuous molding cycles.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrAgRBM6qnEJ9YeJVCkeA_oHu6FIZLkelPAiE9RHwV-V8HH8MAKZSAo82XjN4RpgxPTIwubENuc9xC7nVHfUzH7Wcnd5pF-43wYq0BHdDoS1tP7e-iIx_X6k2BZq-6ClORArYXiMG9CiGhXxlTBF_cbm4W8hQENRBIvynDSqMOegtUCQn_py7iz28qeTE605V9moDBnfnLtIe-Y7I8g9zDzyMnV8TyCPJENejWzN_Mm7jZC24XSEQUpbh_tH9tnA",
    "imageAlt": "Industrial Process Water Cooling Tower at Synat Rubber Products"
  },
  {
    "id": "machine-5",
    "step": "05 • AUTOMATION",
    "title": "Process Control Panel",
    "description": "Centralized power distribution and digital temperature-time regulation across curing and molding stations.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDcFU9vQFH7wPQXfVc3Bgz4wbDTYDhoQxcRxx93iFFnmEE0Fl-wCsGZq8Ea53ClXL0GxqQje6vqMixvcYTv0XlrfPdmdZFTDt-UVaAkUGo_ORXOD6Ta-XOsdlC2loeZDiA4VbC5lOlOyGTNHSSLr0CD7ieVbiRaLu8XBFTLlLYbtqRwK4sViJUu6QMeXMb4lJhmDO1Hv16Qw5MQ1IVkGuBcr9F7NzzyxNgGc_odEweGtgcKrpcgP2UsOyk6XaZqUA",
    "imageAlt": "Main Electrical and Process Control Panel at Synat Rubber Products"
  },
  {
    "id": "machine-6",
    "step": "06 • FORMULATION",
    "title": "Batching & Weighing Desk",
    "description": "Precision-weighed curatives, fillers, and polymers for repeatable Shore A hardness and tensile specs.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrCgTtCrkK_zTJOyWZyyW1yJVbvSeHmwSpGGf8rOMOpD287CCrmh9OhD8l-_EQA7b4ufbuBgpplGzWUML2BYIQjOTp4HtptLULaVhJBg9E6iVc9Afv4eg57V7y8fm98FLetYJz_WROa2JOXC9XSbXWT5O7Vk3oDxDID0cVJA1nfg9L2h2M2O391JwGCLK0CxIs4hNFa6kgfsfYZ_1_2RIJimubr8cKiVC6uGFKdtRiTA58UIWNMsX63D-QltEK-zK8g",
    "imageAlt": "Compound Batching and Digital Weighing Station at Synat Rubber Products"
  },
  {
    "id": "machine-7",
    "step": "07 • TOOLING",
    "title": "Die & Mold Library",
    "description": "Catalogued AS568, ISO 3601, API, and custom OEM tooling ready for rapid production turnaround.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrDJfavC2pbJcIw8Ir0W0OU8qvuKzWDrzfIp5mJaTv1GvuD_xcarDdNWbe9W2BQgc0fVvWf-fGwepw3Qecp6Ml6dHk6l5xCHpejL6ssM3WpeSyZSdDcX93j9HSniqu5mhzp_gZCD1ck8CzVI3s8wg42lEjBEEZl5D9vx393L-o-NSEVTx5DtZE7O4XacLD5I-UB1U-uKZK9vFODd3IiaYuqd-7V4WYfulMD1UHtDjO_m6BQQFi7xQl0AO9jRGQDn",
    "imageAlt": "Precision Die and Mold Inventory Rack at Synat Rubber Products"
  },
  {
    "id": "machine-8",
    "step": "08 • POST-CURING",
    "title": "Post-Curing Oven",
    "description": "Temperature-controlled post-curing chamber stabilizing FKM, HNBR, and Silicone for low compression set.",
    "image": "https://lh3.googleusercontent.com/aida/ALJJyrBuCJRgVcfSSrrdrNImKVLWV57Xkd0OhvqiCjg1kQqVJXxcuB41VRxC0lz_kKOm3CTm61qsvsh8ZaSQbTsrUGv515BMPYGvY_FvFEBBz_zDqjT3o-uc3Ad4GIQ_6cFi7uyi2zqJWJ95tzlEyqbRxQjmNH5b52Ri0OG3kYx19Jz3aKh9uU69En3QJHr9JB6Re3PJ2uijWOlu_4-B4GNiZzKBTIChFFXMy_yZSFMlHNUYxltYJlGDVMpug5S8mgk",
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
