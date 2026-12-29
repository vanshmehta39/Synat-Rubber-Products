/**
 * Material selection guide and typical performance data for each product, from
 * the official Synat Rubber Products catalogue. Keyed by product id.
 * Rows that contradict the product's own part code or name are left out.
 */
export interface MaterialOption {
  name: string;
  strengths: string;
  idealFor?: string;
  temperature?: string;
}

export interface MaterialData {
  options: MaterialOption[];
  /** Compound the performance figures below belong to. */
  testedAs?: string;
  /** Property, typical value, test method. */
  performance?: [string, string, string?][];
}

const FKM_GAS_LIFT: MaterialOption = {
  name: 'Fluorocarbon (Viton®/FKM)',
  strengths: 'Industry standard, with exceptional resistance to hydrocarbons and injection gases.',
  idealFor: 'Most gas lift applications, especially with sour gas or high CO₂.',
};
const NBR_SWEET: MaterialOption = {
  name: 'Nitrile (NBR)',
  strengths: 'Good mechanical properties and excellent resistance to petroleum oils.',
  idealFor: 'Sweet (non-sour) service with low CO₂ and no H₂S.',
};
const CANVAS: MaterialOption = {
  name: 'Canvas fabric',
  strengths: 'Superior anti-extrusion properties, high tensile strength and dimensional stability.',
  idealFor: 'High-pressure support rings in packing stacks, to prevent seal deformation.',
};
const NBR_90: MaterialData['performance'] = [
  ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
  ['Tensile strength', '2,500 psi (17.2 MPa) min.', 'ASTM D412'],
  ['Elongation at break', '300% min.', 'ASTM D412'],
  ['Compression set', '20% max. (22 hrs at 158°F / 70°C)', 'ASTM D395'],
  ['Tear resistance', '100 PLI (17.5 kN/m) min.', 'ASTM D624'],
];
const PU_90: MaterialData['performance'] = [
  ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
  ['Elongation at break', '400% to 500%', 'ASTM D412'],
  ['Tear resistance', '500 to 900 PLI (87 to 157 kN/m)', 'ASTM D624'],
  ['Abrasion resistance (Taber)', 'Excellent (index 80+)', 'ASTM D1044'],
];

export const PRODUCT_MATERIALS: Record<string, MaterialData> = {
  'or-nbr-90': {
    options: [
      { name: 'Nitrile (NBR)', strengths: 'Excellent petroleum oil and fuel resistance, good mechanical properties.', idealFor: 'Hydraulic oil seals, fuel systems, general purpose.', temperature: '-40°C to 121°C' },
      { name: 'Fluorocarbon (Viton®/FKM)', strengths: 'Exceptional heat and chemical resistance, low gas permeability.', idealFor: 'Aerospace, fuels, chemical processing, high temperatures.', temperature: '-26°C to 204°C' },
      { name: 'Hydrogenated nitrile (HNBR)', strengths: 'Better heat, ozone and chemical resistance than NBR, with high tensile strength.', idealFor: 'Oilfield applications and aggressive lubricants.', temperature: '-40°C to 150°C' },
      { name: 'EPDM', strengths: 'Excellent weather, ozone, steam and water resistance.', idealFor: 'Cooling systems, plumbing, outdoor electrical.', temperature: '-51°C to 149°C' },
      { name: 'Silicone (VMQ)', strengths: 'Flexible at extreme high and low temperatures, inert, ozone resistant.', idealFor: 'Medical devices, food and beverage, static gaskets.', temperature: '-62°C to 232°C' },
      { name: 'Neoprene (CR)', strengths: 'Good all-round resistance to weather, ozone, sunlight, flame and moderate oils.', idealFor: 'Refrigerant seals, outdoor enclosures, marine.', temperature: '-40°C to 107°C' },
    ],
    testedAs: 'standard NBR compound',
    performance: [
      ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,500 psi (17.2 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '300% min.', 'ASTM D412'],
      ['Compression set', '20% max. (70 hrs at 212°F / 100°C)', 'ASTM D395'],
    ],
  },
  'bur-ptfe-90d': {
    options: [
      { name: 'PTFE (Teflon®)', strengths: 'Best chemical resistance, ultra-low friction, wide temperature range, no moisture absorption.', idealFor: 'Dynamic applications, corrosive fluids, wide temperatures.' },
      { name: 'Nitrile, Viton®, HNBR', strengths: 'High strength and good abrasion resistance.', idealFor: 'General industrial hydraulics and cost-sensitive applications.' },
    ],
    testedAs: 'PTFE',
    performance: [
      ['Hardness', '90 Shore D (±5)', 'ASTM D2240'],
      ['Coefficient of friction', '0.05 to 0.10 (very low)', 'ASTM D1894'],
      ['Continuous service temperature', '-328°F to 500°F (-200°C to 260°C)'],
      ['Maximum pressure, with seal', '10,000+ psi (690+ bar), system dependent'],
      ['Chemical resistance', 'Excellent; resists almost all industrial chemicals'],
    ],
  },
  'hus-fkm-85': {
    options: [
      { name: 'Viton® (FKM)', strengths: 'Industry standard. Exceptional resistance to hydrocarbons, chemicals, acids and high temperatures.', idealFor: 'Fracking, high-pressure flow lines, sour gas, chemical injection.', temperature: '-26°C to 204°C' },
      { name: 'HNBR', strengths: 'Better heat, abrasion and chemical resistance than NBR. Resists sour gas.', idealFor: 'General oilfield service, drilling mud, moderate chemicals.', temperature: '-34°C to 150°C' },
      { name: 'Nitrile (NBR)', strengths: 'Good mechanical properties, excellent resistance to petroleum-based oils and fluids.', idealFor: 'Water-based mud lines and low-pressure service.', temperature: '-34°C to 121°C' },
    ],
    testedAs: 'FKM compound',
    performance: [
      ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,200 psi (15.2 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '150% min.', 'ASTM D412'],
      ['Compression set', '15% max. (70 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Chemical resistance', 'Excellent to crude oil, H₂S, CO₂, acids and aromatic hydrocarbons'],
    ],
  },
  'dmg-nbr-70': {
    options: [
      { name: 'Nitrile (Buna-N)', strengths: 'Excellent resistance to petroleum-based oils and fluids in drilling mud.', idealFor: 'Service with oil-based mud (OBM).' },
    ],
    testedAs: 'nitrile elastomer',
    performance: [
      ['Hardness', '70 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '6,000 psi (41.4 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '450% min.', 'ASTM D412'],
      ['Abrasion resistance (Taber)', 'Excellent (index 90+)', 'ASTM D1044'],
      ['Tear resistance', '500 PLI (87.5 kN/m) min.', 'ASTM D624'],
    ],
  },
  'bpv-fkm-85': {
    options: [
      { name: 'Fluorocarbon (Viton®/FKM)', strengths: 'Exceptional resistance to hydrocarbons, H₂S, CO₂ and high temperatures.', idealFor: 'Most oil and gas wellbores, including high-pressure, high-temperature wells.' },
    ],
    testedAs: 'FKM compound',
    performance: [
      ['Hardness', '80 to 85 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,200 psi (15.2 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '150% min.', 'ASTM D412'],
      ['Compression set', '15% max. (70 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Chemical resistance', 'Excellent to sour gas (H₂S), CO₂, crude oil, brine and drilling fluids'],
    ],
  },
  'bps-afl-90': {
    options: [
      { name: 'Nitrile', strengths: 'Excellent strength, good resistance to sour gas, amines and high pressure. Often more cost-effective than FKM.', idealFor: 'Moderate sour service, water-based fluids and high compression set requirements.' },
    ],
    testedAs: 'standard compound',
    performance: [
      ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,200 psi (15.2 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '150% min.', 'ASTM D412'],
      ['Compression set', '15% max. (70 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Chemical resistance', 'Excellent to sour gas (H₂S), CO₂, crude oil and brine'],
    ],
  },
  'bs-fkm-90': {
    options: [
      { name: 'Metal ring: stainless steel 304', strengths: 'Provides strength and acts as a torque stop.' },
      { name: 'Seal: Viton® (FKM)', strengths: 'Excellent resistance to petroleum-based oils and fuels.' },
    ],
    testedAs: 'bonded elastomer',
    performance: [
      ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
      ['Leak performance', 'Bubble-tight seal', 'ISO 16527'],
      ['Chemical resistance', 'Excellent to hydraulic oils, greases, water and air'],
      ['Standards compliance', 'DIN 7603, SAE J916, ISO 16527'],
    ],
  },
  'chm-nbr-ss': {
    options: [
      { name: 'Nitrile bonded with stainless steel 304', strengths: 'Excellent general corrosion resistance, good mechanical properties.', idealFor: 'Standard wellbore fluids, non-sour service.' },
      { name: 'Nitrile bonded with brass', strengths: 'Industry standard for severe service. High strength.', idealFor: 'Sour service (H₂S), high pressure and high temperature.' },
    ],
    testedAs: 'metal seal',
    performance: [
      ['Surface finish', 'Under 16 Ra µin (0.4 µm) on critical sealing surfaces', 'ASME B46.1'],
      ['Dimensions', 'Machined to OEM or API tolerances', 'API 6A, API 16A'],
      ['Sour service', 'NACE MR0175 / ISO 15156, on request', 'NACE MR0175'],
    ],
  },
  'glv-csp-fkm': {
    options: [FKM_GAS_LIFT, NBR_SWEET],
    testedAs: 'FKM/Viton® compound',
    performance: [
      ['Hardness', '90 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,000 psi (13.8 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '175% min.', 'ASTM D412'],
      ['Compression set', 'Under 10% (22 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Rebound resilience', 'High, for rapid cycle recovery', 'ASTM D2632'],
    ],
  },
  'ccs-pu-85': {
    options: [{ name: 'Polyurethane (PU)', strengths: 'Outstanding abrasion and tear resistance.', idealFor: 'Crude oil, natural gas, NGL and water lines.' }],
    testedAs: 'premium PU',
    performance: [PU_90[0], ['Tensile strength', '5,000 to 8,000 psi (34 to 55 MPa)', 'ASTM D412'], ...PU_90.slice(1)],
  },
  'hyc-nbr-80': {
    options: [
      { name: 'HYCAR® nitrile (NBR)', strengths: 'Excellent oil, fuel and abrasion resistance; good compression set and water resistance. The most cost-effective oil-resistant elastomer.', idealFor: 'Engines, hydraulics, fuel systems, dynamic rods and pistons.' },
    ],
    testedAs: 'standard compound',
    performance: [
      ...NBR_90.slice(0, 4),
      ['Excellent resistance', 'Petroleum oils, diesel, petrol, greases, water, alcohols, silicone oils'],
      ['Fair resistance', 'Hydraulic fluids (HFA, HFB), propane, butane'],
      ['Poor resistance', 'Ozone, weathering, phosphate ester fluids, brake fluids, ketones, acetone'],
    ],
  },
  'mos2-ma-fkm': {
    options: [{ name: 'Molybdenum disulfide (MoS₂) dry film', strengths: 'Reduces the coefficient of friction and prevents metal adhesion.' }],
    testedAs: 'MoS₂ coating',
    performance: [
      ['Hardness', '1 to 1.5 on the Mohs scale'],
      ['Coefficient of friction', '0.01 to 0.1 in dry conditions', 'ASTM G99/G77'],
    ],
  },
  'odh-fkm-90': {
    options: [
      FKM_GAS_LIFT,
      { name: 'Hydrogenated nitrile (HNBR)', strengths: 'Excellent mechanical strength and good abrasion resistance.', idealFor: 'General service, sweet to moderately sour wells.' },
      NBR_SWEET,
    ],
    testedAs: 'FKM/Viton® compound',
    performance: [
      ['Tensile strength', '2,000 psi (13.8 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '150% min.', 'ASTM D412'],
      ['Compression set', 'Under 15% (22 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Chemical resistance', 'Excellent to sour gas (H₂S), CO₂, crude oil and brine'],
    ],
  },
  'bop-api16a': {
    options: [
      { name: 'Fluorocarbon (Viton®/FKM)', strengths: 'Industry standard, with exceptional resistance to hydrocarbons.', idealFor: 'Most drilling applications, especially offshore and sour service.' },
      { name: 'Hydrogenated nitrile (HNBR)', strengths: 'Excellent mechanical strength and good resistance to sour gas.', idealFor: 'Moderate sour service and applications with high cycling.' },
    ],
    testedAs: 'FKM/Viton® compound',
    performance: [
      ['Hardness', '85 Shore A (±5)', 'ASTM D2240'],
      ['Tensile strength', '2,500 psi (17.2 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '150% min.', 'ASTM D412'],
      ['Compression set', 'Under 15% (22 hrs at 392°F / 200°C)', 'ASTM D395'],
      ['Explosive decompression', 'Excellent resistance', 'ISO 23936-2'],
    ],
  },
  'ptfe-bsh-01': {
    options: [
      { name: 'Virgin PTFE', strengths: 'Highest purity, best chemical and electrical resistance.', idealFor: 'Chemical processing, food and pharmaceutical.' },
      { name: '25% glass-filled', strengths: 'Improved wear resistance and higher compressive strength.', idealFor: 'General industrial and high-load applications.' },
      { name: 'Carbon-filled', strengths: 'Excellent wear resistance and high thermal conductivity.', idealFor: 'Dry running, high load at low speed.' },
      { name: 'Bronze-filled', strengths: 'Highest load capacity, excellent thermal conductivity.', idealFor: 'High loads at low speeds, where heat builds up.' },
    ],
    testedAs: 'PTFE',
    performance: [
      ['Hardness', '50 to 65 Shore D', 'ASTM D2240'],
      ['Coefficient of friction', '0.05 to 0.10 (static, against steel)', 'ASTM D1894'],
      ['Compressive strength', 'About 1,500 psi (10.3 MPa)', 'ASTM D695'],
      ['PV limit, dry', '1,000 to 3,000 psi·fpm (0.035 to 0.105 MPa·m/s)'],
      ['Chemical resistance', 'Excellent; resists almost all industrial chemicals'],
    ],
  },
  'svd-nbr-70': {
    options: [
      { name: 'Nitrile (NBR)', strengths: 'Excellent resistance to petroleum oils and fuels.', idealFor: 'Air, water, hydraulic oil, diesel and fuel oil.' },
      { name: 'EPDM', strengths: 'Excellent resistance to hot water, steam, ozone, weathering and alkalis.', idealFor: 'Hot water, low-pressure steam, chemicals, food processing.' },
      { name: 'Fluorocarbon (FKM/Viton®)', strengths: 'Exceptional resistance to high temperatures and oils.', idealFor: 'Hot oils, fuels and aggressive chemicals.' },
      { name: 'Silicone (VMQ)', strengths: 'Wide temperature range, flexible and inert.', idealFor: 'Food and beverage, medical, pharmaceutical.' },
    ],
    testedAs: 'NBR compound',
    performance: [['Hardness', '70 Shore A (±5)', 'ASTM D2240'], ...NBR_90.slice(1)],
  },
  'scb-nr-60': {
    options: [
      { name: 'Natural rubber (NR)', strengths: 'Excellent damping, high resilience and good tear strength.', idealFor: 'Suspension systems and general-purpose shock absorption.' },
      { name: 'Nitrile (NBR)', strengths: 'Good resistance to oils, fuels and abrasion.', idealFor: 'Engine mounts and machinery in oily surroundings.' },
      { name: 'EPDM', strengths: 'Excellent resistance to weathering, ozone and heat.', idealFor: 'Outdoor and under-bonnet applications.' },
      { name: 'Silicone (VMQ)', strengths: 'Stable across a very wide temperature range.', idealFor: 'High-temperature positions near engines.' },
    ],
    testedAs: 'natural rubber compound',
    performance: [
      ['Tensile strength', '3,000 psi (20.7 MPa) min.', 'ASTM D412'],
      ['Elongation at break', '400% to 600%', 'ASTM D412'],
      ['Compression set', '20% max. (22 hrs at 158°F / 70°C)', 'ASTM D395'],
      ['Rebound resilience', 'Medium to high, excellent for damping', 'ASTM D2632'],
    ],
  },
  'stm-pu-90': {
    options: [{ name: 'Fabric canvas', strengths: 'Industry standard, with superior abrasion and extrusion resistance.', idealFor: 'Most drilling mud applications.' }],
    testedAs: 'polyurethane compound',
    performance: [PU_90[0], ['Tensile strength', '6,000 to 8,000 psi (41 to 55 MPa)', 'ASTM D412'], ...PU_90.slice(1)],
  },
  'eue-hdpe-01': {
    options: [{ name: 'HDPE', strengths: 'Excellent impact strength and good chemical resistance.', idealFor: 'General purpose storage and transport.' }],
    testedAs: 'HDPE',
    performance: [
      ['Tensile strength', '3,000 to 4,500 psi (20.7 to 31.0 MPa)', 'ASTM D638'],
      ['Impact strength (Izod)', '2.0 to 4.0 ft-lb/in (107 to 214 J/m)', 'ASTM D256'],
      ['Operating temperature', '-60°F to 180°F (-51°C to 82°C)'],
      ['Chemical resistance', 'Excellent to acids, alkalis and solvents'],
    ],
  },
  'vp-nbr-90': {
    options: [
      { name: 'Nitrile (NBR)', strengths: 'Excellent balance of wear, oil resistance and cost. Good for most hydraulic fluids.', idealFor: 'General hydraulics at low to medium pressure.' },
      { name: 'Fluorocarbon (FKM/Viton®)', strengths: 'Exceptional high-temperature and chemical resistance. Resists oils, fuels and solvents.', idealFor: 'High-temperature hydraulics, sour service (H₂S), chemical processing.' },
      { name: 'PTFE composite', strengths: 'Lowest friction, excellent chemical resistance, minimal stick-slip.', idealFor: 'Smooth low-friction motion and aggressive media.' },
      CANVAS,
    ],
    testedAs: 'NBR compound',
    performance: NBR_90,
  },
  'glv-vp-90': {
    options: [
      { name: 'Nitrile (NBR)', strengths: 'Cost-effective, excellent resistance to petroleum oils and fuels.', idealFor: 'Surface equipment, non-sour service and cost-sensitive projects.' },
      CANVAS,
    ],
    testedAs: 'NBR compound',
    performance: NBR_90,
  },
  'wh-or-api6a': {
    options: [
      { name: 'Nitrile (NBR) or Viton® (FKM)', strengths: 'Excellent balance of wear, oil resistance and cost. Good for most hydraulic fluids.', idealFor: 'Wellheads, Christmas trees and industrial hydraulics.' },
    ],
    testedAs: 'NBR compound',
    performance: NBR_90,
  },
};
