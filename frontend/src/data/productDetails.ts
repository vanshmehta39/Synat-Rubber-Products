/**
 * Detailed product content, taken from the official Synat Rubber Products
 * catalogue (Oct 2025). Keyed by product id from catalog.ts.
 */

export type ApplicationArea = 'drilling' | 'completion' | 'valves' | 'hydraulics' | 'industrial';

export const APPLICATION_AREAS: { id: ApplicationArea; label: string }[] = [
  { id: 'drilling', label: 'Drilling & well control' },
  { id: 'completion', label: 'Completion & gas lift' },
  { id: 'valves', label: 'Valves & actuators' },
  { id: 'hydraulics', label: 'Hydraulics & pneumatics' },
  { id: 'industrial', label: 'General industry & pipelines' },
];

export interface Feature {
  title: string;
  text: string;
}

export interface Application {
  sector: string;
  uses: string;
}

export interface ProductDetail {
  areas: ApplicationArea[];
  overview: string;
  features: Feature[];
  specs: [string, string][];
  applications: Application[];
}

export const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  'or-nbr-90': {
    areas: ['hydraulics', 'industrial'],
    overview:
      'Precision-molded O-rings that create a reliable, leak-tight seal in static and dynamic applications. Manufactured to the highest standards for consistent performance under pressure, temperature and chemical exposure. All our O-rings are designed as per the Parker catalogue.',
    features: [
      { title: 'Material choice', text: 'A wide range of elastomers to meet specific chemical and environmental resistance needs.' },
      { title: 'Consistent geometry', text: 'Precision molding ensures true geometry and a consistent cross-section for reliable performance.' },
      { title: 'Wide operating range', text: 'Engineered to perform across demanding temperature and pressure conditions.' },
      { title: 'Low compression set', text: 'Maintains sealing force over a long service life, reducing downtime.' },
      { title: 'International standards', text: 'Manufactured to AS568, ISO 3601 and other major standards.' },
    ],
    specs: [
      ['Standard sizes', 'AS568A (inch), ISO 3601-1 (metric), JIS B 2401, custom sizes'],
      ['Cross-section', '0.040", 0.070", 0.103", 0.139", 0.210", 0.275", 0.364" (metric equivalents available)'],
      ['Inside diameter', 'From under 0.030" (0.8 mm) to over 25 ft (7.6 m)'],
      ['Tolerance', '±0.004" per AS568; tighter tolerances on request'],
    ],
    applications: [
      { sector: 'Oil & gas', uses: 'Wellhead equipment, valves, pumps and downhole tools.' },
      { sector: 'Hydraulics & pneumatics', uses: 'Cylinders, pumps, valves and fittings.' },
      { sector: 'Automotive & transportation', uses: 'Engines, transmissions, fuel and brake systems.' },
      { sector: 'Aerospace & defence', uses: 'Fuel systems, hydraulics and landing gear.' },
      { sector: 'Food, medical & pharmaceutical', uses: 'Processing equipment, with FDA and USP Class VI compliant options.' },
      { sector: 'General industry', uses: 'Semiconductor, manufacturing and plant maintenance.' },
    ],
  },

  'bur-ptfe-90d': {
    areas: ['hydraulics', 'drilling'],
    overview:
      'Precision-engineered back-up rings that prevent extrusion and failure of O-rings in high-pressure applications. Installed in the gland alongside the primary seal, they act as a rigid barrier across the clearance gap and extend the life of the whole sealing system.',
    features: [
      { title: 'Stops seal extrusion', text: 'Protects the primary seal from being forced into gap clearances, eliminating nibbling and cutting.' },
      { title: 'Higher pressure ratings', text: 'Lets standard sealing systems operate reliably above 5,000 psi (345 bar).' },
      { title: 'Less downtime', text: 'Greatly extends seal life, reducing machine downtime and total cost of ownership.' },
      { title: 'Low friction', text: 'PTFE offers excellent lubricity, minimising wear on seals and dynamic surfaces.' },
      { title: 'Chemical & temperature resistance', text: 'Compatible with a wide range of harsh media and operating environments.' },
    ],
    specs: [
      ['Compatible standards', 'Fits standard AS568A and ISO 3601-1 O-ring glands'],
      ['Profiles', 'Standard, spiral, snap-in, lathe-cut, solid'],
      ['Cross-section', 'Matches standard O-ring cross-sections (0.070", 0.103", 0.139" and more)'],
      ['Materials', 'PTFE (Teflon®), Nitrile, Viton®, HNBR'],
      ['Use when', 'System pressure above 1,500 psi (100 bar), large gaps, cyclic or pulsating pressure'],
    ],
    applications: [
      { sector: 'Hydraulic cylinders', uses: 'Heavy-duty industrial presses and injection molding machines.' },
      { sector: 'Oil & gas', uses: 'Blowout preventers, downhole tools and wellhead equipment.' },
      { sector: 'Aerospace', uses: 'Landing gear actuators, flight control systems and engine controls.' },
      { sector: 'Heavy equipment', uses: 'Excavators, bulldozers, mining and agricultural machinery.' },
      { sector: 'High-pressure valves & pumps', uses: 'Manifolds, control valves and pump housings.' },
      { sector: 'Marine & offshore', uses: 'Hydraulic winches, steering systems and subsea equipment.' },
    ],
  },

  'hus-fkm-85': {
    areas: ['drilling'],
    overview:
      'Precision-engineered elastomeric rings molded to fit standard hammer union faces. They are the critical component that keeps reusable high-pressure fluid connections safe and leak-tight across oil & gas and industrial service.',
    features: [
      { title: 'Extreme pressure', text: 'Performs reliably in systems from 3,000 to 15,000+ psi.' },
      { title: 'Chemical resistance', text: 'Withstands sour gas (H₂S), crude oil, acids, fracking fluids and wellbore chemicals.' },
      { title: 'Vibration & pulse', text: 'Resists hardening and cracking under severe pressure pulsation and mechanical vibration.' },
      { title: 'Reusable', text: 'Keeps its seal through repeated make-up and break-out cycles of the union.' },
      { title: 'Temperature range', text: 'Stable from arctic conditions to high-heat well sites.' },
    ],
    specs: [
      ['Compatible standards', 'API RP 7H, API 16C, ASME B31.3 · 5K, 10K, 15K types'],
      ['Profiles', 'O-ring, D-ring, square-ring and proprietary molded profiles'],
      ['Sizes', '1", 1½", 2", 3", 4" & 5", 6"'],
      ['Inspection', '100% inspected for defects, dimensions and surface finish'],
    ],
    applications: [
      { sector: 'Oil & gas drilling', uses: 'Mud pump discharge lines, standpipe manifolds, kelly hose connections.' },
      { sector: 'Hydraulic fracturing', uses: 'Zipper manifolds, frac tree connections, high-pressure iron.' },
      { sector: 'Well stimulation & cementing', uses: 'Pump truck lines and cementing head connections.' },
      { sector: 'Flowback & production testing', uses: 'Wellhead connections, choke manifolds, separator lines.' },
      { sector: 'Industrial jetting', uses: 'Hydroblasting, water cutting and descaling equipment.' },
      { sector: 'Mining', uses: 'High-pressure water monitoring and dust suppression systems.' },
    ],
  },

  'dmg-nbr-70': {
    areas: ['valves', 'drilling'],
    overview:
      'Replacement seats that restore DEMCO mud gate valves to their original performance. As the primary wear component, the seat provides the sealing surface against the gate for bubble-tight shut-off in abrasive, high-pressure drilling fluid. Made to exact OEM specifications for a perfect fit.',
    features: [
      { title: 'Abrasion resistance', text: 'Compounds and hardened materials withstand drilling mud, sand and proppants.' },
      { title: 'Reliable shut-off', text: 'Keeps a leak-tight seal after repeated cycles, protecting people and equipment.' },
      { title: 'Longer valve life', text: 'Sacrificial design protects the more expensive valve body from wear.' },
      { title: 'Field-replaceable', text: 'Quick to change in the field, minimising rig downtime.' },
      { title: 'Proven fit', text: 'Guaranteed fit for DEMCO Series D and DG mud gate valves.' },
    ],
    specs: [
      ['Sizes', '2" & 4" DEMCO seat'],
      ['Compatible valves', 'DEMCO Series D & DG (e.g. 2D06, 4D06, 6D06, 8D06)'],
      ['Pressure rating', 'Up to 5,000 psi (344 bar), depending on valve size and class'],
      ['Temperature', '-20°F to 200°F (-29°C to 93°C), material dependent'],
      ['Service', 'Full-bore, abrasive slurry service (on/off)'],
      ['Inspection', '100% inspected for dimensions, surface finish and material integrity'],
    ],
    applications: [
      { sector: 'Oil & gas drilling', uses: 'Mud pump discharge and suction manifolds, shale shaker isolation, tank valves.' },
      { sector: 'Drilling fluid processing', uses: 'Manifolds for desanders, desilters, degassers and mud cleaners.' },
      { sector: 'Hydraulic fracturing', uses: 'Low-pressure slurry lines on blender units.' },
      { sector: 'Well cementing', uses: 'Cementing unit suction and discharge lines.' },
      { sector: 'Workover & stimulation', uses: 'Control valves for acidizing and well treatment fluids.' },
      { sector: 'Mining & industrial', uses: 'Abrasive slurry handling in mineral processing plants.' },
    ],
  },

  'bpv-fkm-85': {
    areas: ['completion', 'drilling'],
    overview:
      'Seals that restore and maintain the sealing function of downhole and surface back pressure valves. They hold pressure from below, prevent backflow and keep the well under control during drilling, completion and testing.',
    features: [
      { title: 'High-pressure integrity', text: 'Reliably holds extreme differential pressure from one direction.' },
      { title: 'Chemical resistance', text: 'Resists H₂S, CO₂, methane, crude oil, completion brines and drilling fluids.' },
      { title: 'Temperature stable', text: 'Keeps elasticity and sealing force across downhole temperature cycles.' },
      { title: 'OEM geometry', text: 'Molded to exact OEM specifications for a quick, correct field replacement.' },
      { title: 'Less non-productive time', text: 'Reliable sealing prevents costly NPT caused by valve failure.' },
    ],
    specs: [
      ['Sizes', '3", two-way check valve, 4" & 5"'],
      ['Compatible valves', 'Baker Hughes, Halliburton, Schlumberger, Weatherford, TIW and others'],
      ['Valve types', 'Differential, automatic fill, circulation and shot-barrel valves'],
      ['Seal type', 'O-rings, D-rings, V-rings, proprietary profiles, metal-to-metal seals'],
      ['Pressure rating', '5,000 to 15,000+ psi differential'],
      ['Temperature', '-20°F to 350°F+ (-29°C to 177°C+), material dependent'],
    ],
    applications: [
      { sector: 'Drilling', uses: 'Drill string float valves that stop backflow up the drill pipe.' },
      { sector: 'Completions', uses: 'Downhole completion tools for zone isolation and fluid placement.' },
      { sector: 'Well testing', uses: 'Downhole test tools that control flow during testing.' },
      { sector: 'Wireline', uses: 'Setting tools and testers used in wireline operations.' },
      { sector: 'Workover & stimulation', uses: 'Tools used during well intervention and fracturing.' },
    ],
  },

  'bps-afl-90': {
    areas: ['completion'],
    overview:
      'High-performance elastomeric seals that create a pressure-tight barrier in ball plug and ball valve applications. Fitted in the sealing groove of the plug, they are energised by wellbore pressure to isolate zones, enable testing and allow safe well intervention.',
    features: [
      { title: 'Pressure activated', text: 'Bubble-tight seal at differential pressures above 10,000 psi.' },
      { title: 'Elastic recovery', text: 'Keeps sealing force after heavy deformation and repeated compression.' },
      { title: 'Chemical resistance', text: 'Resists H₂S, CO₂, completion brines, acids, crude oil and treatment fluids.' },
      { title: 'OEM geometry', text: 'Precision-molded for easy installation and a correct fit.' },
      { title: 'Temperature resilient', text: 'Functions across a wide range of downhole temperatures.' },
    ],
    specs: [
      ['Compatible tools', 'Ball plugs, ball valves, check valves and downhole test tools from various OEMs'],
      ['Seal type', 'O-rings, square-rings and proprietary profiles'],
      ['Pressure rating', '5,000 to 15,000+ psi differential'],
      ['Temperature', '-20°F to 350°F+ (-29°C to 177°C+), compound dependent'],
      ['Sizes', '1" & 2"'],
    ],
    applications: [
      { sector: 'Completions', uses: 'Frac plugs, bridge plugs and packers for zonal isolation during fracturing.' },
      { sector: 'Drilling', uses: 'Drill stem test (DST) tools and casing isolation tools.' },
      { sector: 'Well testing', uses: 'Downhole test tools for reservoir evaluation.' },
      { sector: 'Workover & stimulation', uses: 'Ball-actuated completion tools and sliding sleeves.' },
      { sector: 'Flow control', uses: 'Ball check valves in pumping systems.' },
    ],
  },

  'bs-fkm-90': {
    areas: ['hydraulics', 'industrial'],
    overview:
      'All-in-one sealing washers that combine a metal outer ring with a bonded elastomer sealing element. They replace a separate seal and washer, and are the right choice for screw heads, pipe fittings and flange joints where space is tight and reliability matters.',
    features: [
      { title: 'One part, not two', text: 'Seal and washer in one component, cutting part count and assembly time.' },
      { title: 'Leak-tight', text: 'Reliable in hydraulic and pneumatic systems under high pressure and vibration.' },
      { title: 'Torque stop', text: 'The metal ring prevents over-tightening and protects delicate parts.' },
      { title: 'Space-saving', text: 'Low profile fits where an O-ring and washer would not.' },
      { title: 'Stays in place', text: 'The bonded design cannot be dislodged or twisted like a loose O-ring.' },
    ],
    specs: [
      ['Standards', 'DIN 7603 (metric), SAE J916 (inch), ISO 16527, custom sizes'],
      ['Sizes', 'M3 to M100+ metric; #4 to 1½"+ inch (UNF/UNC)'],
      ['Pressure rating', 'Up to 10,000+ psi (690+ bar), system dependent'],
      ['Temperature', '-40°F to 250°F (-40°C to 121°C), material dependent'],
      ['Metal ring', 'Stainless steel 304'],
      ['Service', 'Static hydraulic & pneumatic sealing'],
    ],
    applications: [
      { sector: 'Hydraulics', uses: 'Pump, valve and cylinder port seals; manifold block plugs; fittings.' },
      { sector: 'Pneumatics', uses: 'Air compressor fittings, valve assemblies and tool connections.' },
      { sector: 'Automotive', uses: 'Brake systems, power steering, fuel injection and engine sensors.' },
      { sector: 'Industrial machinery', uses: 'Presses, injection molding machines and machine tool hydraulics.' },
      { sector: 'Appliances', uses: 'Compressor fittings and water valve connections.' },
      { sector: 'Plumbing & HVAC', uses: 'High-pressure water and refrigerant connections.' },
    ],
  },

  'chm-nbr-ss': {
    areas: ['drilling'],
    overview:
      'Metal-to-metal seals for the most demanding well cementing work. They give a gas-tight barrier that withstands extreme pressure, abrasive cement slurry and the shock of plug dropping, and are built into cementing head top and bottom connectors.',
    features: [
      { title: 'Extreme pressure', text: 'Working pressure above 10,000 psi, test pressure up to 15,000 psi.' },
      { title: 'Erosion resistance', text: 'Hardened surfaces resist wear from high-density cement slurry.' },
      { title: 'Temperature resilient', text: 'Unaffected by temperature swings that harden or degrade elastomers.' },
      { title: 'Mechanically robust', text: 'Withstands plugs being dropped at full operating pressure.' },
      { title: 'Reusable', text: 'Can serve multiple jobs when inspected and maintained, lowering cost per job.' },
      { title: 'Gas-tight', text: 'Seals against methane and other wellbore gases.' },
    ],
    specs: [
      ['Sizes', '5½", 9¾", 9¾" QC, 10¾"'],
      ['Application', 'Cementing head top & bottom connectors, plug launching systems'],
      ['Compatible standards', 'API RP 10F, API 6A, 6AX, 16A, 16C; custom for OEM heads'],
      ['Pressure rating', '5,000 to 15,000+ psi (PSL 3G)'],
      ['Temperature', '-50°F to 450°F (-46°C to 232°C), material and design dependent'],
      ['Service', 'Sour service (NACE MR0175 compliant options)'],
    ],
    applications: [
      { sector: 'Well cementing', uses: 'Primary and remedial cementing of surface, intermediate and production casing.' },
      { sector: 'Plug launching', uses: 'Sealing the main bore while top and bottom plugs are released.' },
      { sector: 'HPHT wells', uses: 'Wells where elastomeric seals would fail from heat or chemicals.' },
      { sector: 'Sour gas wells', uses: 'Wells with high concentrations of H₂S and CO₂.' },
      { sector: 'Offshore', uses: 'Operations where reliability and safety are non-negotiable.' },
    ],
  },

  'glv-csp-fkm': {
    areas: ['completion'],
    overview:
      'Precision-molded pads that seal the check valve mechanism of gas lift valves. They give a bubble-tight seal on the seat, stopping wellbore fluid from flowing back into the gas injection system, which keeps gas lift efficient and protects the injection system from corrosion.',
    features: [
      { title: 'High-cycle fatigue resistance', text: 'Withstands repeated slamming of the check valve without cracking or taking a set.' },
      { title: 'Fast recovery', text: 'Returns to shape after every cycle to keep sealing.' },
      { title: 'Gas & chemical resistance', text: 'Resists CO₂, N₂, H₂S, crude oil and completion brines.' },
      { title: 'Precision fit', text: 'Molded to OEM specifications for consistent performance and easy field replacement.' },
      { title: 'Temperature stable', text: 'Keeps sealing force across gas lift well temperatures.' },
    ],
    specs: [
      ['Compatible valves', 'Gas lift check valves from Baker Hughes, Schlumberger, Halliburton, Weatherford'],
      ['Sizes', '1" & 1.5"'],
      ['Valve types', 'Spring-loaded check valves, dome-charged check mechanisms'],
      ['Seat type', 'Bonded elastomeric pads, molded on a metal seat or as a discrete ring'],
      ['Pressure rating', '1,000 to 5,000+ psi differential'],
      ['Temperature', '-20°F to 300°F+ (-29°C to 149°C+), material dependent'],
    ],
    applications: [
      { sector: 'Gas lift completions', uses: 'Side-pocket mandrel gas lift valves.' },
      { sector: 'Production optimisation', uses: 'Prevents backflow so injection gas is used efficiently.' },
      { sector: 'Sour gas production', uses: 'Protects injection systems in H₂S and CO₂ wells.' },
      { sector: 'Continuous & intermittent lift', uses: 'Reliable in all gas lift design types.' },
      { sector: 'Workover', uses: 'Replacing worn pads during well servicing.' },
    ],
  },

  'ccs-pu-85': {
    areas: ['industrial'],
    overview:
      'Polyurethane cones for pipeline pigs and scrapers. The blades scrape wax, scale and debris from the pipe wall, while the flexible conical body holds a pressure seal to keep the pig driving forward, so one durable part both cleans and propels.',
    features: [
      { title: 'Scrapes and seals', text: 'Aggressive blades combined with a pressure-energised sealing lip.' },
      { title: 'Abrasion resistance', text: 'Premium tear-resistant polyurethane for long runs through abrasive debris.' },
      { title: 'Flexible memory', text: 'Flexes through bends, diameter changes and oval pipe while keeping wall contact.' },
      { title: 'High tensile strength', text: 'Withstands the forces of pigging operations.' },
      { title: 'Chemical resistance', text: 'Resists crude oil, natural gas, NGLs and common contaminants.' },
    ],
    specs: [
      ['Application', 'Cleaning pigs: batching, scraping, foam pig enhancers'],
      ['Compatible pigs', 'Various OEM and universal designs (Knapp, Girard and others)'],
      ['Sizes', '2" to 60"+ (DN50 to DN1500+), custom sizes'],
      ['Pressure rating', 'Up to 2,500 psi (172 bar), system dependent'],
      ['Temperature', '-20°F to 180°F (-29°C to 82°C), material dependent'],
    ],
    applications: [
      { sector: 'Oil & gas pipelines', uses: 'Wax removal, batching in multi-product lines, post-construction cleaning.' },
      { sector: 'Gas transmission', uses: 'Condensate removal and drying.' },
      { sector: 'Refining', uses: 'Product separation and residue cleaning in refinery and terminal lines.' },
      { sector: 'Chemical processing', uses: 'Cleaning and separation in chemical transport pipelines.' },
      { sector: 'Water & wastewater', uses: 'Biofilm and sediment removal in large-diameter lines.' },
    ],
  },

  'hyc-nbr-80': {
    areas: ['hydraulics', 'industrial'],
    overview:
      'Seals made from HYCAR nitrile (NBR), the industry standard for petroleum oils, fuels and greases. A strong balance of performance, durability and cost, with excellent resistance to abrasion, compression set and extrusion.',
    features: [
      { title: 'Oil & fuel resistance', text: 'Performs in petroleum hydrocarbons, synthetic oils, greases and fuels.' },
      { title: 'Abrasion resistance', text: 'Durable against wear, ideal for dynamic applications.' },
      { title: 'Strong mechanical properties', text: 'High tensile and tear strength for long service life.' },
      { title: 'Cost-effective', text: 'Premium performance at a competitive price.' },
      { title: 'Low compression set', text: 'Maintains sealing force over long periods.' },
    ],
    specs: [
      ['Types', 'O-rings, X-rings, back-up rings, custom molded shapes, hydraulic seals'],
      ['Standard sizes', 'AS568A, ISO 3601, JIS B 2401, custom sizes'],
      ['Hardness range', '40 to 90 Shore A'],
      ['Temperature', '-40°F to 250°F (-40°C to 121°C)'],
      ['Colour', 'Typically black'],
    ],
    applications: [
      { sector: 'Automotive', uses: 'Engines, transmissions, fuel systems, power steering, air conditioning.' },
      { sector: 'Aerospace', uses: 'Fuel, oil and hydraulic systems.' },
      { sector: 'Industrial', uses: 'Hydraulic cylinders, pumps, valves and machinery.' },
      { sector: 'Marine', uses: 'Fuel, oil and cooling systems.' },
      { sector: 'Appliances', uses: 'Fuel lines, washing machines and dishwashers.' },
    ],
  },

  'mos2-ma-fkm': {
    areas: ['drilling'],
    overview:
      'Premium male adapter seals that pair a high-strength body with a molybdenum disulfide (MoS₂) solid lubricant coating. The coating prevents galling and seizing in threaded connections, so they hold where standard seals fail under extreme pressure, heat or sour service.',
    features: [
      { title: 'Anti-galling', text: 'MoS₂ coating cuts make-up friction and prevents cold welding of threads.' },
      { title: 'Gas-tight', text: 'Metal-to-metal seal impermeable to methane and H₂S.' },
      { title: 'Extreme ratings', text: 'Performs above 15,000 psi and 1,000°F (538°C).' },
      { title: 'Reusable', text: 'Survives repeated make-and-break cycles.' },
      { title: 'Chemically inert', text: 'Resists corrosion, oxidation, wellbore fluids, acids and solvents.' },
    ],
    specs: [
      ['Thread standards', 'API line pipe, API buttress, NPT, proprietary OEM threads'],
      ['Sizes', '1" to 6"+ and other common adapter sizes; custom sizes'],
      ['Pressure rating', '5,000 to 20,000+ psi, system and size dependent'],
      ['Temperature', '-50°F to 1,200°F (-46°C to 649°C)'],
      ['Service', 'Sour (NACE MR0175), HTHP and sweet service'],
      ['Coating', 'Molybdenum disulfide (MoS₂) or proprietary anti-gall compound'],
    ],
    applications: [
      { sector: 'Oil & gas drilling', uses: 'Drill string connections, mud pump lines, standpipe manifolds, cementing heads.' },
      { sector: 'Hydraulic fracturing', uses: 'Frac iron, zipper manifolds, pump discharge and wellhead connections.' },
      { sector: 'Completion & intervention', uses: 'Wireline and coiled tubing connectors, lubricator risers, trees.' },
      { sector: 'Surface production', uses: 'Flow lines, choke manifolds and test separators.' },
      { sector: 'Process industries', uses: 'Reactor connections, chemical injection skids, cryogenic service.' },
    ],
  },

  'odh-fkm-90': {
    areas: ['completion'],
    overview:
      'Outside-diameter seals for the outer groove of Type H gas lift valves and two-way check valves. As the primary barrier, they make sure injection gas goes through the valve into the tubing instead of leaking around it into the casing annulus.',
    features: [
      { title: 'Gas-tight', text: 'Bubble-tight static seal between valve body and mandrel, preventing gas bypass.' },
      { title: 'Wear resistance', text: 'Resists abrasion from running in and out of the well.' },
      { title: 'High differential pressure', text: 'Holds pressure from the casing annulus side.' },
      { title: 'Chemical resistance', text: 'Withstands CO₂, N₂, sweet and sour gas, crude oil and brines.' },
      { title: 'Secure fit', text: 'Molded to OEM grooves so it does not roll or twist during installation.' },
    ],
    specs: [
      ['Compatible valves', 'Type H gas lift valves from Baker Hughes, Camco, Schlumberger and others'],
      ['Seal type', 'Static elastomeric seal molded to specific gland dimensions'],
      ['Pressure rating', 'Up to 5,000 psi differential, system dependent'],
      ['Temperature', '-20°F to 350°F (-29°C to 177°C), material dependent'],
      ['Service', 'Sour service (NACE MR0175 compliant options)'],
    ],
    applications: [
      { sector: 'Gas lift completions', uses: 'All Type H side-pocket mandrel gas lift valves.' },
      { sector: 'Production optimisation', uses: 'Ensures all injection gas is used to lift fluid.' },
      { sector: 'Sour gas production', uses: 'Keeps corrosive fluids away from casing and injection gas.' },
      { sector: 'Workover', uses: 'Replaced whenever a valve is pulled, for a gas-tight re-installation.' },
    ],
  },

  'bop-api16a': {
    areas: ['drilling'],
    overview:
      'The primary static barrier between wellbore pressure and the environment. Engineered to API specifications and fitted to the outside of BOP rams and preventers, these seals are the last line of defence in well control.',
    features: [
      { title: 'Full pressure containment', text: 'Seals to API 16A BOP ratings of 5,000, 10,000, 15,000 and 20,000 psi.' },
      { title: 'Harsh environments', text: 'Performs in H₂S, CO₂, methane, oil-based mud and aggressive fluids.' },
      { title: 'Mechanical strength', text: 'High tensile and tear strength for installation, pressure cycles and shock.' },
      { title: 'Temperature stability', text: 'From seabed conditions to high-temperature wells.' },
      { title: 'Compliance', text: 'Meets or exceeds API 16A and NACE MR0175/ISO 15156 requirements.' },
    ],
    specs: [
      ['Application', 'Ram-type BOPs, annular preventers, connectors'],
      ['Standards', 'API 16A, API 6A, NACE MR0175/ISO 15156'],
      ['Pressure rating', '2,000 to 20,000+ psi, matching BOP working pressure'],
      ['Temperature', '-20°F to 350°F+ (-29°C to 177°C+), compound dependent'],
      ['Service', 'Sour, HPHT and offshore/marine service'],
    ],
    applications: [
      { sector: 'Drilling rigs', uses: 'Primary well control equipment on onshore and offshore rigs.' },
      { sector: 'Well intervention & workover', uses: 'BOPs used during well maintenance.' },
      { sector: 'Subsea', uses: 'Subsea BOP stacks thousands of feet below sea level.' },
      { sector: 'Pressure testing', uses: 'Surface and subsea wellhead testing.' },
    ],
  },

  'ptfe-bsh-01': {
    areas: ['valves', 'industrial'],
    overview:
      'Precision-machined bushings in virgin or reinforced PTFE (Teflon®) for actuators and linear motion systems. They are self-lubricating, chemically inert and maintenance-free, guiding shafts, pistons and stems where lubricated metal bearings would fail.',
    features: [
      { title: 'Very low friction', text: 'Self-lubricating with no oil or grease, so no contamination risk.' },
      { title: 'Chemically inert', text: 'Unaffected by virtually all industrial chemicals and solvents.' },
      { title: 'Wide temperature range', text: 'Reliable from extreme cold to high heat.' },
      { title: 'Clean & maintenance-free', text: 'Suits food, pharmaceutical and semiconductor equipment.' },
      { title: 'Electrical insulator', text: 'Excellent dielectric properties.' },
    ],
    specs: [
      ['Material', 'Virgin, glass-filled, carbon-filled or bronze-filled PTFE'],
      ['Types', 'Flanged bushings, sleeve bushings, wear strips, custom machined parts'],
      ['Sizes', '¼" to 12"+ (6 mm to 300 mm+) ID; custom sizes'],
      ['Temperature', '-328°F to 500°F (-200°C to 260°C)'],
      ['Pressure rating', 'Up to 25,000 psi (1,720 bar), reinforced grades'],
      ['Colour', 'White (virgin), black (carbon-filled), brown (bronze-filled)'],
    ],
    applications: [
      { sector: 'Oil & gas', uses: 'Actuators for valves, BOPs and Christmas tree components.' },
      { sector: 'Chemical processing', uses: 'Valve actuators, pump shafts and agitators.' },
      { sector: 'Aerospace', uses: 'Flight control actuators and landing gear components.' },
      { sector: 'Food & pharmaceutical', uses: 'Lubricant-free filling, packaging and process equipment.' },
      { sector: 'Semiconductor', uses: 'Wafer handling robots and precision stages.' },
      { sector: 'Water treatment', uses: 'Valve and gate actuators.' },
    ],
  },

  'svd-nbr-70': {
    areas: ['valves', 'industrial'],
    overview:
      'Precision-molded diaphragms that act as the dynamic seal and actuation membrane in pilot-operated solenoid valves. They separate the pilot chamber from line pressure and turn pilot pressure into the movement that opens and closes the valve.',
    features: [
      { title: 'Precise actuation', text: 'Consistent, responsive flexing over millions of cycles.' },
      { title: 'Bubble-tight', text: 'Seals fully against the valve seat with no internal leakage.' },
      { title: 'Media compatibility', text: 'Available in elastomers for aggressive, ultra-pure or common fluids.' },
      { title: 'Temperature & pressure', text: 'Performs across a wide range of operating conditions.' },
      { title: 'Long life', text: 'High fatigue resistance and low compression set.' },
    ],
    specs: [
      ['Application', 'Pilot-operated (semi-direct) solenoid valves, pulse valves'],
      ['Compatibility', 'Fits major OEM valves (ASCO, Bürkert, SMC, Parker and others)'],
      ['Pressure rating', '0–150 psi (10 bar) typical; up to 1,000 psi (69 bar)'],
      ['Temperature', '-40°F to 300°F+ (-40°C to 150°C+), material dependent'],
      ['Service life', '1 million+ cycles, depending on media, pressure and temperature'],
    ],
    applications: [
      { sector: 'Industrial automation', uses: 'Process control, pneumatic actuation, packaging machinery.' },
      { sector: 'Water treatment', uses: 'Control of water, chemicals and gases.' },
      { sector: 'Medical & dental', uses: 'Air, water, vacuum and sanitiser control.' },
      { sector: 'Food & beverage', uses: 'Dispensers, fillers and wash-down systems.' },
      { sector: 'HVAC/R', uses: 'Refrigerant, water and air flow control.' },
      { sector: 'Oil & gas', uses: 'Fuel handling, instrument air, chemical injection.' },
    ],
  },

  'scb-nr-60': {
    areas: ['industrial'],
    overview:
      'Precision-molded rubber bushes that absorb shock, damp vibration and take up misalignment between connected parts. They turn impact and vibration energy into harmless heat, protecting equipment and extending its life.',
    features: [
      { title: 'Vibration damping', text: 'Isolates vibration, reducing noise and protecting sensitive parts.' },
      { title: 'Shock absorption', text: 'Absorbs energy from sudden loads, jolts and impacts.' },
      { title: 'Misalignment compensation', text: 'Accommodates static and dynamic misalignment.' },
      { title: 'Fatigue resistant', text: 'Durable under repeated cyclic loading.' },
      { title: 'Maintenance-free', text: 'Needs no lubrication.' },
    ],
    specs: [
      ['Type', 'Bonded rubber-to-metal bushes, solid rubber bushings, sleeve insulators'],
      ['Mounting', 'Press-fit, bolted, sleeved'],
      ['Sizes', 'M6 to M50+ (¼" to 2"+ ID); custom sizes'],
      ['Load capacity', 'Light to heavy duty, by size and compound'],
      ['Temperature', '-40°F to 180°F (-40°C to 82°C), material dependent'],
    ],
    applications: [
      { sector: 'Automotive', uses: 'Suspension, engine mounts, stabiliser links, control arms.' },
      { sector: 'Industrial machinery', uses: 'Presses, conveyors, motors, pumps and compressors.' },
      { sector: 'Railway', uses: 'Bogie suspension, couplers and cabin mounts.' },
      { sector: 'Aerospace', uses: 'Engine mounts and avionics isolation.' },
      { sector: 'Appliances', uses: 'Washing machines, dryers and power tools.' },
      { sector: 'Civil engineering', uses: 'Expansion joints, seismic isolators, bridge bearings.' },
    ],
  },

  'stm-pu-90': {
    areas: ['valves', 'drilling'],
    overview:
      'Stem seals that contain pressure and keep abrasive drilling mud out of the stem thread and bonnet of mud gate valves. They seal the stem as it moves to open or close the gate, keeping the valve smooth and reliable.',
    features: [
      { title: 'Abrasion resistance', text: 'Reinforced compounds withstand mud laden with sand and barite.' },
      { title: 'Pressure containment', text: 'Seals wellbore and pump pressure against leaks to atmosphere.' },
      { title: 'Low friction', text: 'Smooth stem operation under side load, preventing galling.' },
      { title: 'Contaminant exclusion', text: 'Keeps abrasives out of the stem threads and bonnet.' },
      { title: 'Long service life', text: 'Extends maintenance intervals.' },
    ],
    specs: [
      ['Compatible valves', 'DEMCO, WKM, Cameron, Shaffer and other OEM mud gate valves'],
      ['Valve types', 'Manual and hydraulic mud valves, BOP valves'],
      ['Seal type', 'U-cups, V-rings, spring-energised seals, wipers'],
      ['Pressure rating', 'Up to 5,000 psi (345 bar), system dependent'],
      ['Temperature', '-20°F to 200°F (-29°C to 93°C), material dependent'],
    ],
    applications: [
      { sector: 'Oil & gas drilling', uses: 'Rig mud systems, mud pump lines, shale shaker isolation, tank valves.' },
      { sector: 'Drilling fluid processing', uses: 'Desander, desilter, degasser and mud cleaner manifolds.' },
      { sector: 'Hydraulic fracturing', uses: 'Low-pressure slurry lines on blenders and fluid ends.' },
      { sector: 'Well cementing', uses: 'Cementing unit suction and discharge lines.' },
      { sector: 'Mining & industrial', uses: 'Abrasive slurry handling.' },
    ],
  },

  'eue-hdpe-01': {
    areas: ['drilling'],
    overview:
      'Thread protectors that shield the precision-machined threads of oilfield tubing and casing during storage, transport and handling. They guard against impact, dirt, moisture and corrosion so pipe makes up quickly and leak-free on the rig floor.',
    features: [
      { title: 'Impact resistance', text: 'Prevents nicks, dents and galling on thread crests and seals.' },
      { title: 'Environmental seal', text: 'Keeps out dirt, sand, moisture and corrosive contaminants.' },
      { title: 'Reusable', text: 'Built for multiple uses.' },
      { title: 'Lightweight', text: 'Much lighter than steel protectors, safer to handle.' },
      { title: 'Colour coding', text: 'Available in colours to identify grade, size or customer.' },
      { title: 'Non-sparking', text: 'Safe in hazardous areas; will not rust or fuse to the thread.' },
    ],
    specs: [
      ['Thread standard', 'API EUE (external upset end), 8rd, 10rd and others'],
      ['API specification', 'API 5CT (casing and tubing)'],
      ['Sizes', '2⅜" to 4½" (common tubing sizes)'],
      ['Type', 'Single-end (pin or box) and double-end protectors'],
      ['Installation', 'Thread-on, snap-on, slide-on'],
      ['Material', 'HDPE, polyurethane, nylon, composite'],
    ],
    applications: [
      { sector: 'Drilling', uses: 'Protecting production tubing, casing and drill pipe threads.' },
      { sector: 'Completion & workover', uses: 'Safeguarding tubulars on the way to and from the well site.' },
      { sector: 'Pipe mills & storage', uses: 'Protecting new pipe at mills, yards and distribution centres.' },
      { sector: 'Logistics', uses: 'Shielding threads during trucking, shipping and rail transport.' },
    ],
  },

  'vp-nbr-90': {
    areas: ['hydraulics'],
    overview:
      'Molded chevron packing sets for reciprocating pistons and rods in hydraulic and pneumatic cylinders. The stacked multi-lip design seals from vacuum to over 10,000 psi, and rising pressure energises the lips to seal tighter.',
    features: [
      { title: 'Huge pressure range', text: 'One design seals from vacuum to very high pressure.' },
      { title: 'Pressure-energised', text: 'Lips expand against gland and rod as pressure rises.' },
      { title: 'Contamination tolerant', text: 'The V shape helps exclude dirt and debris.' },
      { title: 'Wear compensation', text: 'The stack keeps contact as lips wear, extending life.' },
      { title: 'Forgiving', text: 'Tolerates misalignment and bore imperfections.' },
    ],
    specs: [
      ['Application', 'Piston and rod seals in hydraulic & pneumatic cylinders'],
      ['Configuration', 'Multiple V-rings with male and female adapters'],
      ['Materials', 'NBR, FKM, canvas fabric, PTFE composite'],
      ['Pressure rating', 'Vacuum to 10,000+ psi (690+ bar)'],
      ['Temperature', '-40°F to 250°F+ (-40°C to 121°C+), material dependent'],
      ['Standards', 'Can be made to ISO, NFPA and JIC standards'],
    ],
    applications: [
      { sector: 'Mobile equipment', uses: 'Cylinders in excavators, bulldozers, loaders and cranes.' },
      { sector: 'Industrial machinery', uses: 'Hydraulic presses, injection molding, metal stamping.' },
      { sector: 'Oil & gas', uses: 'Jack-up leg cylinders, BOP actuators, mud pump pistons.' },
      { sector: 'Aerospace', uses: 'Landing gear, flap controls and cargo door cylinders.' },
      { sector: 'Marine', uses: 'Steering gear, winches and hatch actuators.' },
      { sector: 'Power generation', uses: 'Turbine controls and dam gate actuators.' },
    ],
  },

  'glv-vp-90': {
    areas: ['completion'],
    overview:
      'Sealing stacks that contain high-pressure injection gas inside the operating mechanism of gas lift valves. The multi-lip, pressure-energised design prevents gas bypass and protects the valve internals from wellbore fluid.',
    features: [
      { title: 'Pressure-energised', text: 'Seals tighter as operating pressure rises, for zero gas bypass.' },
      { title: 'Gas sealing', text: 'Contains methane, CO₂, N₂ and H₂S.' },
      { title: 'Fatigue resistance', text: 'Withstands constant cycling of the check mechanism.' },
      { title: 'Sour service', text: 'Resists wellbore fluids, injection gas and downhole heat.' },
      { title: 'Durable', text: 'Resists extrusion, abrasion and explosive decompression.' },
    ],
    specs: [
      ['Application', 'Gas lift valve operating pistons and stems'],
      ['Compatibility', 'Major OEM gas lift valves (Baker Hughes, Schlumberger, Halliburton)'],
      ['Configuration', 'Stacked V-ring sets with anti-extrusion components'],
      ['Materials', 'Nitrile and canvas fabric'],
      ['Pressure rating', '1,000 to 5,000+ psi differential'],
      ['Temperature', '-20°F to 300°F+ (-29°C to 149°C+), material dependent'],
      ['Sizes', '1", 1.5"'],
    ],
    applications: [
      { sector: 'Gas lift completions', uses: 'Type H side-pocket mandrel gas lift valves.' },
      { sector: 'Production optimisation', uses: 'Ensures injection gas is fully used to lift fluid.' },
      { sector: 'Sour gas production', uses: 'Keeps corrosive fluid out of the injection system.' },
      { sector: 'Workover', uses: 'Replaced whenever a valve is pulled.' },
    ],
  },

  'wh-or-api6a': {
    areas: ['drilling'],
    overview:
      'O-rings for the critical static and dynamic sealing points in wellhead and Christmas tree assemblies. Made to API and NACE standards, they are the primary barrier against releases of oil, gas and H₂S under extreme pressure and temperature.',
    features: [
      { title: 'Pressure containment', text: 'Seals API 6A ratings from 2,000 to 20,000 psi (138 to 1,380 bar).' },
      { title: 'Chemical resistance', text: 'Resists H₂S, CO₂, methane, crude oil, brines and treatment acids.' },
      { title: 'Temperature stability', text: 'From arctic conditions to high-temperature wells.' },
      { title: 'Robust material', text: 'High tensile strength, low compression set, resists explosive decompression.' },
      { title: 'Compliance', text: 'Meets API 6A, API 17D and NACE MR0175/ISO 15156.' },
    ],
    specs: [
      ['Standards', 'API 6A, API 17D (subsea), NACE MR0175/ISO 15156'],
      ['Pressure rating', '2,000 to 20,000+ psi (138 to 1,380+ bar)'],
      ['Temperature', '-60°F to 350°F+ (-51°C to 177°C+), material dependent'],
      ['Service', 'Sour, HPHT and offshore/marine service'],
      ['Sizes', 'Custom-molded to fit major OEM wellhead profiles'],
    ],
    applications: [
      { sector: 'Onshore', uses: 'Christmas trees, tubing heads, casing heads, casing spools.' },
      { sector: 'Offshore', uses: 'Surface and subsea wellheads, trees and manifolds.' },
      { sector: 'Intervention & workover', uses: 'BOP stacks, tubing hangers, test trees.' },
      { sector: 'Pressure testing', uses: 'Wellhead isolation tools and test plugs.' },
    ],
  },
};
