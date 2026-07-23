import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  ShieldCheck, 
  TreePine, 
  Compass, 
  Users, 
  DollarSign, 
  Info, 
  Sparkles, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Leaf, 
  MapPin, 
  Globe2, 
  Home, 
  Utensils, 
  ShoppingBag, 
  Waves,
  ArrowDown,
  ArrowRight,
  HelpCircle,
  FileText
} from 'lucide-react';

interface NodeDetail {
  id: string;
  title: string;
  category: 'institution' | 'plan' | 'policy' | 'destination' | 'community' | 'service' | 'demand';
  acronym?: string;
  subtitle: string;
  description: string;
  inputs: string[];
  outputs: string[];
  keyPlayers: string;
  financingMechanism: string;
  sustainabilityControls: string[];
}

const nodeDetailsMap: Record<string, NodeDetail> = {
  'tce': {
    id: 'tce',
    title: 'Ministry of Tourism and Creative Economy',
    acronym: 'T+CE / Kemenparekraf',
    category: 'institution',
    subtitle: 'National Tourism Policy & Destination Branding',
    description: 'Lead government body responsible for national tourism planning, destination marketing, sustainable tourism certification, and community capacity building in priority marine tourist hubs.',
    inputs: ['National Development Budget (APBN)', 'Regional Tourism Strategy Data', 'International Visitor Trends'],
    outputs: ['Integrated Tourism Master Plans (ITMPs)', 'Green Destination Guidelines', 'Homestay & Guiding Certifications'],
    keyPlayers: 'Ministry of Tourism & Creative Economy, Provincial Tourism Offices (Dinas Pariwisata)',
    financingMechanism: 'State budget allocations, special autonomy funds (DAK Pariwisata), and multi-lateral tourism development grants.',
    sustainabilityControls: ['SNI 9042:2021 Cleanliness, Health, Safety, and Environment (CHSE) guidelines', 'Carrying capacity limits for high-vulnerability marine parks']
  },
  'kkp': {
    id: 'kkp',
    title: 'Ministry of Marine Affairs and Fisheries',
    acronym: 'KKP',
    category: 'institution',
    subtitle: 'Marine Conservation & Coastal Zoning Authority',
    description: 'Central ministry overseeing marine spatial planning (RZWP-3-K), Marine Protected Area (MPA) networks, and fisheries management, ensuring ecotourism aligns with biodiversity conservation.',
    inputs: ['Marine Biodiversity Audits', 'EVIKA Protection Evaluations', 'Fisheries & Coastal Zoning Surveys'],
    outputs: ['MPA Zoning Frameworks', 'Marine Ecotourism Operating Permits', 'Blue Carbon Conservation Regulations'],
    keyPlayers: 'KKP Directorate General of Marine Spatial Management (DJPRL), MPA Management Units (BPSPL)',
    financingMechanism: 'State marine conservation funds, Marine Protected Area user fees, and Global Environment Facility (GEF) blue economy projects.',
    sustainabilityControls: ['Strict core zone prohibitions against motorized watersports or anchoring', 'EVIKA-based annual MPA effectiveness audits']
  },
  'conservation_org': {
    id: 'conservation_org',
    title: 'Conservation Organizations & Park Authorities',
    acronym: 'Parks / Conservation Units',
    category: 'institution',
    subtitle: 'On-the-Ground Ecological Monitoring & Protection',
    description: 'National park authorities (Balai Taman Nasional) and specialized conservation organizations executing ecological surveillance, coral propagation, ranger patrols, and wildlife protection.',
    inputs: ['Scientific Research Data', 'Ranger Patrol Resources', 'Community Biodiversity Monitoring'],
    outputs: ['Biodiversity Baseline Reports', 'Patrol Enforcement Logs', 'Park Entrance Fee Collection Frameworks'],
    keyPlayers: 'Balai Taman Nasional (e.g. Komodo, Bunaken, Wakatobi), Local MPA Management Authorities (Uptd KKPD)',
    financingMechanism: 'Government park operational budgets, visitor entry fees, and co-management conservation trusts.',
    sustainabilityControls: ['Diver & snorkeler safety/ecological briefings', 'Mandatory dive guide-to-visitor ratios']
  },
  'ngo_foreign': {
    id: 'ngo_foreign',
    title: 'NGOs & International Donors',
    acronym: 'NGOs / Foreign Partners',
    category: 'institution',
    subtitle: 'Technical Assistance & Blended Finance Catalysts',
    description: 'International civil society, philanthropic foundations, and bilateral development agencies providing catalytic capital, technical expertise, mangrove restoration, and community empowerment.',
    inputs: ['Philanthropic Grants', 'International Scientific Expertise', 'Community-Based Management Toolkits'],
    outputs: ['Blue Carbon Restoration Projects', 'Community Eco-Guide Training', 'Alternative Livelihood Pre-Financing'],
    keyPlayers: 'WWF Indonesia, Conservation International, Coral Triangle Center, YKAN (Yayasan Konservasi Alam Nusantara), RARE, USAID, KfW, ADB',
    financingMechanism: 'Philanthropic grants, green bonds, debt-for-nature swaps, and blended impact investment facilities.',
    sustainabilityControls: ['Independent impact auditing', 'Community benefit-sharing covenants']
  },
  'itmps': {
    id: 'itmps',
    title: 'Integrated Tourism Master Plans',
    acronym: 'ITMPs',
    category: 'plan',
    subtitle: 'Cross-Sectoral Spatial, Infrastructure & Waste Management Frameworks',
    description: 'Comprehensive 15-20 year master plans co-developed by T+CE, KKP, PUPR, and local governments to harmonize regional infrastructure, solid waste treatment, clean utilities, transport networks, and carrying capacity in marine tourism clusters.',
    inputs: ['Spatial Carrying Capacity Studies', 'Environmental Impact Assessments', 'Local Government Public Works Programs', 'Waste & Infrastructure Audits'],
    outputs: ['Area Infrastructure & Transport Master Plans', 'Waste Management & Material Recovery Systems (TPS3R)', 'Solar Desalination & Clean Vessel Mooring Facilities', 'Zonal Tourism Development Caps'],
    keyPlayers: 'Bappenas, Ministry of Public Works & Housing (PUPR), Regional Planning Agencies (Bappeda), Local Waste Cooperatives',
    financingMechanism: 'Joint central government infrastructure budgets, World Bank Regional Infrastructure Development Funds (RIDF), Public-Private Partnerships (PPP), Green Sukuk.',
    sustainabilityControls: ['Mandatory Strategic Environmental Assessments (KLHS)', 'Zero-plastic marine discharge compliance', 'Phased development triggers bound to local waste treatment capacity']
  },
  'mpas': {
    id: 'mpas',
    title: 'Marine Protected Areas & Conservation Reserves',
    acronym: 'MPAs & Sanctuaries',
    category: 'plan',
    subtitle: 'Legally Protected Marine Habitats & Ecosystem Hotspots',
    description: 'Designated marine sanctuaries, coral reef reserves, and critical habitats managed under multi-tier zoning (Core Protection, Sustainable Fisheries, Tourism & Utilization, and Traditional Use zones) to safeguard marine biodiversity while enabling high-value eco-visitation.',
    inputs: ['KKP Marine Zoning Charters', 'Coral Reef & Habitat Biodiversity Audits', 'Park Authority Management Rules', 'Local Customary Laws (Sasi/Awig-Awig)'],
    outputs: ['Zonal Mooring Buoy Networks', 'Protected Species Sanctuaries', 'High-Value Coral Reef Diving & Snorkeling Sites', 'Regulated Marine Tourism Access Points'],
    keyPlayers: 'National Park Managers, Provincial Marine Services, Conservation Rangers, Local Marine Dive Guides, Indigenous Coastal Councils',
    financingMechanism: 'MPA Conservation Fees, National Park Entry Tickets, Coral Adoption Programs, and Environmental Service Payment (PES) schemes.',
    sustainabilityControls: ['No-take core zones & zero anchor damage policy', 'Strict visitor & diver caps per marine site', 'Touch-free wildlife interaction protocols']
  },
  'mangroves_carbon': {
    id: 'mangroves_carbon',
    title: 'Coastal Protection Mandates',
    acronym: 'Coastal Mandates',
    category: 'plan',
    subtitle: 'Ecosystem Restoration, Natural Buffers & Blue Carbon Strategy',
    description: 'Policy directives, restoration frameworks, and shoreline protection mandates that establish natural mangrove barriers, seagrass conservation, coastal resilience, and blue carbon accounting.',
    inputs: ['BRGM & NGO Conservation Mandates', 'Community Tree Nurseries', 'Carbon Credit Accreditation Standards', 'Coastal Vulnerability Audits'],
    outputs: ['Mangrove Plantation & Conservation Projects', 'Verified Blue Carbon Asset Units & Credits', 'Mangrove Boardwalk Eco-Trails', 'Natural Storm Surge & Erosion Shoreline Buffers'],
    keyPlayers: 'Peatland and Mangrove Restoration Agency (BRGM), Local Mangrove Cooperatives, Blue Carbon Developers, Coastal Community Groups',
    financingMechanism: 'Voluntary Carbon Market (VCM) credits, CSR funds, donor-funded restoration grants, green bonds.',
    sustainabilityControls: ['Native mangrove species replanting protocols', 'Community-monitored survival rate benchmarks']
  },
  'policy_engine': {
    id: 'policy_engine',
    title: 'Policy & Regulatory Integration Engine',
    acronym: 'POLICY',
    category: 'policy',
    subtitle: 'Cross-Government Alignment & Enforcement',
    description: 'The overarching policy framework harmonizing tourism licensing, spatial zoning, waste standards, tax collection, and conservation enforcement to guarantee destination sustainability.',
    inputs: ['ITMP Infrastructure Guidelines', 'MPA Zoning Directives', 'Blue Carbon Policy Frameworks'],
    outputs: ['Sustainable Destination Operating Charter', 'Mandatory Tourist Tax Regulations', 'Local Operator Licensing Criteria'],
    keyPlayers: 'Provincial Governors, Regent Offices (Bupati), Joint Ministry Taskforces',
    financingMechanism: 'Provincial and Regency revenue collection systems, tax administration budgets.',
    sustainabilityControls: ['Annual destination sustainability index scoring', 'Inter-agency compliance audits']
  },
  'sustainable_destination': {
    id: 'sustainable_destination',
    title: 'Sustainable Destination Core',
    acronym: 'Sustainable Destination',
    category: 'destination',
    subtitle: 'Integrated Balance of Community, Ecosystem & Visitor Flow',
    description: 'The focal operational hub where conservation rules, community enterprises, local resource management, visitor demand, and financial flows intersect into a renewable coastal ecosystem.',
    inputs: ['Government Policy Directives', 'Local Community Resources & Cultural Stewardship', 'Domestic & International Visitor Demand'],
    outputs: ['Protected Coastal Natural Assets', 'Reinvested Conservation Revenues', 'Sustained Local Community Livelihoods'],
    keyPlayers: 'Destination Management Organizations (DMOs), Village Tourism Committees (Pokdarwis), Local Enterprise Units (BUMDes)',
    financingMechanism: 'Blended revenue streams combining visitor service spending, tourist taxes, park fees, and green concession licenses.',
    sustainabilityControls: ['Real-time visitor tracking & carrying capacity enforcement', 'Periodic ecological indicator reviews']
  },
  'local_providers': {
    id: 'local_providers',
    title: 'Local Service Providers & Coastal Community',
    acronym: 'Local Providers',
    category: 'community',
    subtitle: 'Frontline Ecosystem Stewards & Business Operators',
    description: 'Community-based micro-enterprises, village cooperatives, women-led groups, and local entrepreneurs delivering authentic eco-tourism services while actively conserving natural coastal assets.',
    inputs: ['Natural Beauty & Coastal Ecosystems', 'Local Culture & Indigenous Knowledge', 'Direct Visitor Expenditure'],
    outputs: ['Low-Impact Eco-Services', 'Active Habitat Conservation & Monitoring', 'Local Economic Wealth Retention'],
    keyPlayers: 'Village Tourism Groups (Pokdarwis), Women Homestay Cooperatives, Local Captains & Boat Operators',
    financingMechanism: 'Direct tourist cash & digital payments, village fund micro-grants (Dana Desa), green micro-loans (Arisan/KUR).',
    sustainabilityControls: ['100% local sourcing targets', 'Community eco-code of conduct compliance']
  },
  'service_tours': {
    id: 'service_tours',
    title: 'Eco-Tours & Guided Activities',
    acronym: 'Mangrove & Dive Tours',
    category: 'service',
    subtitle: 'Low-Carbon, High-Value Guided Coastal Expeditions',
    description: 'Guided mangrove kayak tours, coral reef diving, turtle monitoring walks, and dolphin watching operated with small group sizes and strict ecological guidelines.',
    inputs: ['Local Guide Expertise', 'Solar/Electric or Low-Emission Boats', 'Safety Equipment & Marine Certification'],
    outputs: ['Visitor Eco-Education', 'Direct Local Guide Income', 'Diver Sightings Data for Conservation Monitoring'],
    keyPlayers: 'Local Certified Dive Guides, Mangrove Kayak Cooperatives, Community Rangers',
    financingMechanism: 'Direct tour booking fees, dive equipment rentals, guided tour packages.',
    sustainabilityControls: ['Mandatory guest caps (e.g. max 6 divers per guide)', 'Strict zero-touch marine life policy']
  },
  'service_homestay': {
    id: 'service_homestay',
    title: 'Community Eco-Homestays',
    acronym: 'Eco-Lodges & Homestays',
    category: 'service',
    subtitle: 'Low-Carbon, Low Land/Water Intensity Accommodations',
    description: 'Locally built, traditional timber and bamboo guest houses owned and operated by coastal families, utilizing solar power, rainwater harvesting, and local organic waste composting.',
    inputs: ['Sustainable Local Building Materials', 'Rainwater & Solar Microgrid Utilities', 'Family Hospitality'],
    outputs: ['Authentic Cultural Hospitality', 'High In-Village Cash Retention (up to 85%)', 'Minimal Land/Water Footprint'],
    keyPlayers: 'Women-Led Homestay Associations, Coastal Families, Local Carpentry Cooperatives',
    financingMechanism: 'Room night bookings via direct messaging, local tourism associations, or community booking sites.',
    sustainabilityControls: ['Low water-use fixtures', 'Zero air-conditioning / natural ventilation design standards']
  },
  'service_handicraft': {
    id: 'service_handicraft',
    title: 'Sustainable Handicrafts & Artisan Goods',
    acronym: 'Artisan Crafts',
    category: 'service',
    subtitle: 'Sustainably Sourced Local Cultural Artifacts',
    description: 'Handmade souvenirs, natural-dyed textiles (Batik/Ikat), shell-free jewelry, and recycled ghost-net crafts created by coastal women artisans using ethically harvested natural materials.',
    inputs: ['Ethically Sourced Natural Materials', 'Traditional Weaving/Carving Knowledge', 'Recycled Marine Debris'],
    outputs: ['Cultural Preservation', 'Supplemental Household Income for Women', 'Unique Low-Impact Keepsakes'],
    keyPlayers: 'Women Artisan Cooperatives, Local Craft Masters, Youth Recycled Art Collectives',
    financingMechanism: 'Direct souvenir sales, artisan workshop experiences, fair-trade craft exports.',
    sustainabilityControls: ['100% ban on endangered marine products (e.g. turtle shell, shark teeth, hard coral)', 'Eco-friendly natural dye sourcing']
  },
  'service_food_bev': {
    id: 'service_food_bev',
    title: 'Local Seafood & Food / Beverage Services',
    acronym: 'Coastal F&B',
    category: 'service',
    subtitle: 'Sustainably Caught Local Marine Cuisine & Beverages',
    description: 'Village warungs, seafood eateries, and eco-cafes serving seafood purchased directly from local artisanal fishers, highlighting traditional culinary heritage and zero single-use plastics.',
    inputs: ['Sustainably Caught Local Fish & Crabs', 'Organic Village Produce', 'Zero-Plastic Packaging'],
    outputs: ['Fresh Local Cuisine', 'Direct Income for Local Artisanal Fishers & Farmers', 'Organic Kitchen Waste Composting'],
    keyPlayers: 'Local Warung Owners, Coastal Women Cooking Collectives, Artisanal Small-Scale Fishers',
    financingMechanism: 'Direct meal sales, eco-cooking masterclass packages, catering for group tours.',
    sustainabilityControls: ['Strict prohibition on undersized or egg-bearing crabs/fish', 'Zero single-use plastic bottles/straws']
  },
  'domestic_travelers': {
    id: 'domestic_travelers',
    title: 'Domestic Travelers & Regional Visitors',
    acronym: 'Domestic Demand',
    category: 'demand',
    subtitle: 'Growing National Demand for Nature & Coastal Getaways',
    description: 'Indonesian travelers seeking nature retreats, family weekend trips, diving excursions, and cultural experiences, representing a resilient baseline demand for coastal destinations.',
    inputs: ['Domestic Airline & Ferry Routes', 'Social Media Inspiration', 'Personal Disposable Income'],
    outputs: ['Local Economy Cash Injections', 'Support for Regional Business Ecosystems', 'Resource Usage & Waste'],
    keyPlayers: 'Indonesian Urban Travelers, Marine Enthusiasts, Educational & Student Groups',
    financingMechanism: 'Direct out-of-pocket spending on travel, accommodations, food, and entrance fees.',
    sustainabilityControls: ['Domestic eco-tourism awareness campaigns', 'Digital park fee ticketing apps']
  },
  'international_travelers': {
    id: 'international_travelers',
    title: 'International Eco-Travelers & Divers',
    acronym: 'International Demand',
    category: 'demand',
    subtitle: 'High-Yield Foreign Visitors Focused on Biodiversity',
    description: 'Global divers, nature enthusiasts, and eco-conscious tourists attracted by Indonesia\'s world-renowned marine biodiversity, Coral Triangle reefs, and pristine coastal landscapes.',
    inputs: ['International Long-Haul Flights', 'Global Dive & Eco-Tourism Agencies', 'Visa & Entry Authorizations'],
    outputs: ['Foreign Currency Inflows', 'High Tourist Tax & Park Fee Contributions', 'Long-Haul Aviation Carbon Emissions'],
    keyPlayers: 'Global Marine Eco-Tourists, Certified Scuba Divers, Conservation Volunteers',
    financingMechanism: 'International credit card payments, pre-booked eco-tour packages, mandatory international conservation levies.',
    sustainabilityControls: ['Mandatory MPA tourist levies ($20-$100/visit)', 'Carbon offset voluntary contribution prompts']
  }
};

export default function EcotourismValueChainVisual() {
  const [selectedNode, setSelectedNode] = useState<string>('sustainable_destination');
  const [flowFilter, setFlowFilter] = useState<'all' | 'governance' | 'community' | 'traveler'>('all');

  const detail = nodeDetailsMap[selectedNode] || nodeDetailsMap['sustainable_destination'];

  // Highlight helper for diagram components based on flow filter or selected node
  const isNodeActive = (id: string) => selectedNode === id;

  const isFlowVisible = (type: 'governance' | 'community' | 'traveler') => {
    if (flowFilter === 'all') return true;
    return flowFilter === type;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 text-white space-y-6 shadow-xl">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-sky-500/20 text-sky-300 border border-sky-500/30 font-mono text-[9.5px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Systemic Operations Flow Map
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              Interactive Value Chain Diagram
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-serif font-bold text-white tracking-tight flex items-center gap-2">
            <Compass className="h-6 w-6 text-sky-400 shrink-0" />
            Coastal Eco-Tourism Value Chain & Ecosystem Architecture
          </h3>
          <p className="text-xs text-slate-300 font-sans max-w-3xl leading-relaxed">
            Mapping the multi-stakeholder governance layer (T+CE, KKP, MPAs, ITMPs), core policy integration, local community service providers (tours, homestays, crafts, F&amp;B), and traveler demand dynamics.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/80 shrink-0">
          <span className="text-[9.5px] font-mono text-slate-400 px-2 font-bold uppercase tracking-wider">Filter Flows:</span>
          <button
            onClick={() => setFlowFilter('all')}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
              flowFilter === 'all'
                ? 'bg-sky-500 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            All Systems
          </button>
          <button
            onClick={() => setFlowFilter('governance')}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
              flowFilter === 'governance'
                ? 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Policy &amp; MPAs
          </button>
          <button
            onClick={() => setFlowFilter('community')}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
              flowFilter === 'community'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Local Services
          </button>
          <button
            onClick={() => setFlowFilter('traveler')}
            className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
              flowFilter === 'traveler'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Traveler &amp; Money
          </button>
        </div>
      </div>

      {/* Main Diagram Canvas */}
      <div className="relative bg-slate-950/80 border border-slate-800 rounded-2xl p-4 md:p-6 overflow-x-auto shadow-inner">
        
        {/* Top Legend Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-slate-400 mb-6 pb-3 border-b border-slate-800/80">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block border border-blue-300"></span>
              Institutional Governance &amp; Plans
            </span>
            <span className="flex items-center gap-1.5 text-amber-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block border border-amber-300"></span>
              Local Providers &amp; Community
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block border border-emerald-300"></span>
              Traveler Demand &amp; Reinvested Fees
            </span>
            <span className="flex items-center gap-1.5 text-rose-400 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block border border-rose-300"></span>
              Resource Impact Loop
            </span>
          </div>
          <span className="text-[9px] text-slate-400 font-sans italic">
            💡 Click any node in the flowchart to view detailed inputs, outputs &amp; financing rules.
          </span>
        </div>

        {/* System Flow Diagram Container */}
        <div className="min-w-[880px] space-y-8 py-2">
          
          {/* LAYER 1: Top Institutional Governance Enablers */}
          <div className={`transition-all duration-300 ${isFlowVisible('governance') ? 'opacity-100' : 'opacity-30'}`}>
            <div className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-blue-400" />
              1. Institutional Enablers &amp; National Stakeholders
            </div>
            <div className="grid grid-cols-3 gap-4">
              {/* Column 1: T+CE */}
              <button
                onClick={() => setSelectedNode('tce')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative group flex flex-col justify-between ${
                  isNodeActive('tce')
                    ? 'bg-blue-900/80 border-sky-400 text-white shadow-lg shadow-sky-500/20 scale-[1.01]'
                    : 'bg-slate-900/90 border-slate-700/80 text-slate-200 hover:border-blue-400/80 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-extrabold text-sky-400 bg-sky-950/80 border border-sky-800/80 px-2 py-0.5 rounded">
                      T+CE
                    </span>
                    <Building2 className="h-4 w-4 text-sky-400" />
                  </div>
                  <div className="text-xs font-bold font-serif text-white group-hover:text-sky-300 transition-colors">
                    Min. Tourism &amp; Creative Econ.
                  </div>
                  <div className="text-[9.5px] font-sans text-slate-400 mt-0.5">
                    (Kemenparekraf)
                  </div>
                  <p className="text-[9.5px] font-sans text-slate-300 mt-2 leading-relaxed">
                    National tourism destination planning, green marketing, sustainable tourism standards &amp; CHSE certifications.
                  </p>
                </div>
                <div className="text-[8.5px] font-mono text-sky-400 font-bold mt-2 uppercase block">
                  Policy Direction → ITMPs &amp; Marketing
                </div>
              </button>

              {/* Column 2: KKP Policy Direction with Conservation Org / Parks under KKP */}
              <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-700/80 space-y-2 flex flex-col justify-between">
                <div>
                  <button
                    onClick={() => setSelectedNode('kkp')}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer relative group ${
                      isNodeActive('kkp')
                        ? 'bg-blue-900/90 border-sky-400 text-white shadow-md'
                        : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-sky-400/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-extrabold text-sky-400 bg-sky-950/80 border border-sky-800/80 px-2 py-0.5 rounded">
                        KKP
                      </span>
                      <Waves className="h-3.5 w-3.5 text-sky-400" />
                    </div>
                    <div className="text-xs font-bold font-serif text-white group-hover:text-sky-300 transition-colors">
                      Min. Marine Affairs &amp; Fisheries
                    </div>
                    <div className="text-[9.5px] font-sans text-slate-400 mt-0.5">
                      (Marine Spatial Planning, Zoning &amp; Policy Direction)
                    </div>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 my-1.5 text-[9px] font-mono font-semibold text-emerald-400">
                    <ArrowDown className="h-3 w-3 text-emerald-400 shrink-0" />
                    <span>Delegated On-the-Ground Authority &amp; Park Management</span>
                  </div>

                  <button
                    onClick={() => setSelectedNode('conservation_org')}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer relative group ${
                      isNodeActive('conservation_org')
                        ? 'bg-emerald-900/90 border-emerald-400 text-white shadow-md'
                        : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:border-emerald-400/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded">
                        Parks
                      </span>
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                    <div className="text-xs font-bold font-serif text-white group-hover:text-emerald-300 transition-colors">
                      Conservation Org &amp; Park Authorities
                    </div>
                    <div className="text-[9.5px] font-sans text-slate-400 mt-0.5">
                      (Balai Taman Nasional &amp; Local MPA Units)
                    </div>
                  </button>
                </div>

                <div className="text-[8.5px] font-mono text-emerald-400 font-bold uppercase block text-center pt-1 border-t border-slate-800">
                  Policy Direction &amp; Park Management → Feeds into MPAs
                </div>
              </div>

              {/* Column 3: NGO / Foreign Partners */}
              <button
                onClick={() => setSelectedNode('ngo_foreign')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative group flex flex-col justify-between ${
                  isNodeActive('ngo_foreign')
                    ? 'bg-blue-900/80 border-purple-400 text-white shadow-lg shadow-purple-500/20 scale-[1.01]'
                    : 'bg-slate-900/90 border-slate-700/80 text-slate-200 hover:border-purple-400/80 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-extrabold text-purple-400 bg-purple-950/80 border border-purple-800/80 px-2 py-0.5 rounded">
                      Donors
                    </span>
                    <Globe2 className="h-4 w-4 text-purple-400" />
                  </div>
                  <div className="text-xs font-bold font-serif text-white group-hover:text-purple-300 transition-colors">
                    NGO &amp; Foreign Partners
                  </div>
                  <div className="text-[9.5px] font-sans text-slate-400 mt-0.5">
                    (Technical, Scientific &amp; Grant Support)
                  </div>
                  <p className="text-[9.5px] font-sans text-slate-300 mt-2 leading-relaxed">
                    International civil society, philanthropic foundations (WWF, CI, CTC, YKAN, RARE) providing catalytic capital &amp; blue carbon expertise.
                  </p>
                </div>
                <div className="text-[8.5px] font-mono text-purple-400 font-bold mt-2 uppercase block">
                  Catalytic Support → Coastal Protection Mandates
                </div>
              </button>
            </div>
          </div>

          {/* Connective Arrows Down */}
          <div className="grid grid-cols-3 text-slate-600 px-8 -my-3 pointer-events-none">
            <div className="flex justify-center">
              <ArrowDown className="h-4 w-4 text-sky-500/80 animate-bounce" />
            </div>
            <div className="flex justify-center">
              <ArrowDown className="h-4 w-4 text-emerald-500/80 animate-bounce" />
            </div>
            <div className="flex justify-center">
              <ArrowDown className="h-4 w-4 text-purple-500/80 animate-bounce" />
            </div>
          </div>

          {/* LAYER 2: Master Plans & Ecological Frameworks */}
          <div className={`transition-all duration-300 ${isFlowVisible('governance') ? 'opacity-100' : 'opacity-30'}`}>
            <div className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-blue-400" />
              2. Spatial Planning &amp; Conservation Frameworks
            </div>
            <div className="grid grid-cols-3 gap-4">
              
              {/* ITMPs Node */}
              <button
                onClick={() => setSelectedNode('itmps')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isNodeActive('itmps')
                    ? 'bg-blue-900/80 border-sky-400 text-white shadow-md scale-[1.01]'
                    : 'bg-slate-900/90 border-slate-700/80 text-slate-200 hover:border-sky-400/70 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold font-serif text-sky-300 flex items-center justify-between mb-1">
                    <span>ITMPs (Tourism &amp; Infrastructure Master Plans)</span>
                    <FileText className="h-4 w-4 text-sky-400 shrink-0" />
                  </div>
                  <div className="text-[9.5px] font-mono text-sky-400/90 font-semibold mb-1">
                    T+CE, KKP, PUPR &amp; Local Gov
                  </div>
                  <p className="text-[9.5px] font-sans text-slate-300 leading-snug">
                    Integrated spatial planning, eco-infrastructure, solid waste management (TPS3R) &amp; destination carrying capacity caps.
                  </p>
                </div>
                <span className="text-[8.5px] font-mono text-sky-400 font-bold mt-2.5 uppercase block">
                  + Green Infrastructure &amp; Waste Systems
                </span>
              </button>

              {/* MPAs Node */}
              <button
                onClick={() => setSelectedNode('mpas')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isNodeActive('mpas')
                    ? 'bg-emerald-900/80 border-emerald-400 text-white shadow-md scale-[1.01]'
                    : 'bg-slate-900/90 border-slate-700/80 text-slate-200 hover:border-emerald-400/70 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold font-serif text-emerald-300 flex items-center justify-between mb-1">
                    <span>MPAs &amp; Marine Conservation Areas</span>
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  </div>
                  <div className="text-[9.5px] font-mono text-emerald-400/90 font-semibold mb-1">
                    Zoning, Coral Reefs &amp; Habitats
                  </div>
                  <p className="text-[9.5px] font-sans text-slate-300 leading-snug">
                    Legally protected marine reserves, no-take core zones, mooring networks &amp; high-value dive/snorkel sites.
                  </p>
                </div>
                <span className="text-[8.5px] font-mono text-emerald-400 font-bold mt-2.5 uppercase block">
                  + Protected Marine Biodiversity Sites
                </span>
              </button>

              {/* Coastal Protection Mandates Node */}
              <button
                onClick={() => setSelectedNode('mangroves_carbon')}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isNodeActive('mangroves_carbon')
                    ? 'bg-teal-900/80 border-teal-400 text-white shadow-md scale-[1.01]'
                    : 'bg-slate-900/90 border-slate-700/80 text-slate-200 hover:border-teal-400/70 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold font-serif text-teal-300 flex items-center justify-between mb-1">
                    <span>Coastal Protection Mandates</span>
                    <TreePine className="h-4 w-4 text-teal-400 shrink-0" />
                  </div>
                  <div className="text-[9.5px] font-mono text-teal-400/90 font-semibold mb-1">
                    Restoration &amp; Natural Coastal Barriers
                  </div>
                  <p className="text-[9.5px] font-sans text-slate-300 leading-snug">
                    Policy directives for coastal mangrove buffers, seagrass protection, shoreline resilience &amp; blue carbon offsets.
                  </p>
                </div>
                <span className="text-[8.5px] font-mono text-teal-400 font-bold mt-2.5 uppercase block">
                  + Mangrove Restoration &amp; Blue Carbon
                </span>
              </button>

            </div>
          </div>

          {/* LAYER 3: POLICY Central Convergence & Engine */}
          <div className="flex flex-col items-center justify-center space-y-2">
            <button
              onClick={() => setSelectedNode('policy_engine')}
              className={`px-8 py-3 rounded-2xl border-2 text-center transition-all cursor-pointer relative group ${
                isNodeActive('policy_engine')
                  ? 'bg-blue-600 border-sky-300 text-white shadow-xl scale-105 shadow-blue-500/30'
                  : 'bg-gradient-to-r from-blue-900 via-sky-900 to-blue-900 border-sky-500/60 text-white hover:border-sky-300'
              }`}
            >
              <div className="text-xs font-mono font-black tracking-widest text-sky-200 uppercase flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4 text-sky-300 animate-pulse" />
                POLICY ENGINE &amp; REGULATORY FRAMEWORK
                <Sparkles className="h-4 w-4 text-sky-300 animate-pulse" />
              </div>
              <div className="text-[10px] text-slate-200 font-sans mt-0.5">
                Harmonizing spatial zoning, tourist tax, Carrying Capacity &amp; Conservation Licenses
              </div>
            </button>
            <ArrowDown className="h-5 w-5 text-sky-400 animate-bounce" />
          </div>

          {/* LAYER 4: CORE DESTINATION ECOSYSTEM & INTERACTIONS */}
          <div className="bg-slate-900/90 border-2 border-sky-700/60 p-5 rounded-2xl space-y-6 relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-[10px] font-mono font-black uppercase tracking-widest text-sky-400 flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-sky-400" />
                Central Hub: Sustainable Destination Operations
              </span>
              <button
                onClick={() => setSelectedNode('sustainable_destination')}
                className="text-[9.5px] font-mono font-bold bg-sky-950 text-sky-300 border border-sky-800 px-2 py-0.5 rounded hover:bg-sky-900 transition-colors"
              >
                Inspect Core Destination Box
              </button>
            </div>

            {/* 3-Column Layout: Local Providers (Left) | Sustainable Destination (Center) | Travelers (Right) */}
            <div className="grid grid-cols-12 gap-4 items-stretch">
              
              {/* LEFT COLUMN: Local Providers & Community Services */}
              <div className={`col-span-4 space-y-3 transition-all duration-300 ${isFlowVisible('community') ? 'opacity-100' : 'opacity-40'}`}>
                <button
                  onClick={() => setSelectedNode('local_providers')}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isNodeActive('local_providers')
                      ? 'bg-amber-900/90 border-amber-400 text-white shadow-lg'
                      : 'bg-slate-800/90 border-amber-500/50 text-slate-100 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-serif font-black text-amber-300 uppercase tracking-tight">
                      Local Providers
                    </span>
                    <Users className="h-4 w-4 text-amber-400" />
                  </div>
                  <p className="text-[9.5px] text-slate-300 leading-snug">
                    Community operators using beauty / natural resources &amp; conserving areas via low-impact activities.
                  </p>
                </button>

                {/* Sub-services breakdown list */}
                <div className="space-y-1.5 pl-3 border-l-2 border-amber-500/40">
                  <div className="text-[9px] font-mono uppercase text-amber-400 font-bold tracking-wider mb-1">
                    Services Provided:
                  </div>

                  {/* Service 1: Tours */}
                  <button
                    onClick={() => setSelectedNode('service_tours')}
                    className={`w-full p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      isNodeActive('service_tours')
                        ? 'bg-amber-900/80 border-amber-300 text-amber-100'
                        : 'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:border-amber-400/60'
                    }`}
                  >
                    <div className="font-bold font-serif flex items-center gap-1.5 text-amber-200">
                      <Compass className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      Eco-Tours &amp; Guided Activities
                    </div>
                    <div className="text-[9px] text-slate-300 font-sans mt-0.5">
                      Low carbon, limited trips, people caps
                    </div>
                  </button>

                  {/* Service 2: Homestay */}
                  <button
                    onClick={() => setSelectedNode('service_homestay')}
                    className={`w-full p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      isNodeActive('service_homestay')
                        ? 'bg-amber-900/80 border-amber-300 text-amber-100'
                        : 'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:border-amber-400/60'
                    }`}
                  >
                    <div className="font-bold font-serif flex items-center gap-1.5 text-amber-200">
                      <Home className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      Homestays &amp; Eco-Lodges
                    </div>
                    <div className="text-[9px] text-slate-300 font-sans mt-0.5">
                      Low carbon, low land/water use
                    </div>
                  </button>

                  {/* Service 3: Handicrafts */}
                  <button
                    onClick={() => setSelectedNode('service_handicraft')}
                    className={`w-full p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      isNodeActive('service_handicraft')
                        ? 'bg-amber-900/80 border-amber-300 text-amber-100'
                        : 'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:border-amber-400/60'
                    }`}
                  >
                    <div className="font-bold font-serif flex items-center gap-1.5 text-amber-200">
                      <ShoppingBag className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      Handicrafts &amp; Artisan Goods
                    </div>
                    <div className="text-[9px] text-slate-300 font-sans mt-0.5">
                      Sustainable sourcing of natural goods
                    </div>
                  </button>

                  {/* Service 4: Food / Bev */}
                  <button
                    onClick={() => setSelectedNode('service_food_bev')}
                    className={`w-full p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      isNodeActive('service_food_bev')
                        ? 'bg-amber-900/80 border-amber-300 text-amber-100'
                        : 'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:border-amber-400/60'
                    }`}
                  >
                    <div className="font-bold font-serif flex items-center gap-1.5 text-amber-200">
                      <Utensils className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      Food &amp; Beverage
                    </div>
                    <div className="text-[9px] text-slate-300 font-sans mt-0.5">
                      Local artisanal seafood, zero plastic
                    </div>
                  </button>
                </div>
              </div>

              {/* CENTER COLUMN: Sustainable Destination Central Core Box */}
              <div className="col-span-4 flex flex-col justify-center items-center text-center p-4 bg-gradient-to-b from-sky-950/90 to-blue-950/90 border-2 border-sky-400/80 rounded-2xl shadow-xl space-y-3 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-400"></div>
                
                <div className="w-12 h-12 rounded-full bg-sky-900/80 border border-sky-400 flex items-center justify-center text-sky-300 shadow-inner">
                  <Compass className="h-7 w-7 text-sky-300 animate-spin-slow" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-black text-amber-300 uppercase tracking-widest block">
                    Core Operational Node
                  </span>
                  <h4 className="text-lg font-serif font-black text-white">
                    Sustainable Destination
                  </h4>
                  <p className="text-[10px] text-slate-300 leading-tight max-w-xs font-sans">
                    Self-sustaining ecosystem balancing ecological carrying capacity, community livelihoods &amp; visitor satisfaction.
                  </p>
                </div>

                {/* Key Interaction Vectors inside Box */}
                <div className="w-full space-y-1.5 text-left text-[9.5px] font-sans bg-slate-900/80 p-2.5 rounded-xl border border-sky-800/80">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                    <ArrowRight className="h-3 w-3 shrink-0" />
                    <span>Uses natural beauty &amp; conserves area</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                    <DollarSign className="h-3 w-3 shrink-0" />
                    <span>Traveler fees reinvested into MPAs</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    <span>Resource consumption &amp; waste pressure</span>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Demand Side (Travelers) & Interaction Vectors */}
              <div className={`col-span-4 space-y-3 transition-all duration-300 ${isFlowVisible('traveler') ? 'opacity-100' : 'opacity-40'}`}>
                <div className="space-y-2">
                  <div className="text-[9px] font-mono uppercase text-emerald-400 font-bold tracking-wider mb-1 flex items-center justify-between">
                    <span>Demand &amp; Visitor Flow</span>
                    <Globe2 className="h-3.5 w-3.5 text-emerald-400" />
                  </div>

                  {/* Domestic Traveler (Non-clickable) */}
                  <div className="w-full p-2.5 rounded-xl border border-emerald-700/50 bg-slate-800/80 text-left">
                    <div className="text-xs font-serif font-extrabold text-emerald-300">
                      Domestic Traveler
                    </div>
                    <div className="text-[9px] font-sans text-slate-300">
                      Regional &amp; national eco-tourists
                    </div>
                  </div>

                  {/* International Traveler (Non-clickable) */}
                  <div className="w-full p-2.5 rounded-xl border border-emerald-700/50 bg-slate-800/80 text-left">
                    <div className="text-xs font-serif font-extrabold text-emerald-300">
                      International Traveler
                    </div>
                    <div className="text-[9px] font-sans text-slate-300">
                      High-yield foreign divers &amp; nature seekers
                    </div>
                  </div>
                </div>

                {/* 3 Interaction Flows Box */}
                <div className="space-y-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-[9.5px]">
                  <div className="font-mono text-[9px] text-slate-400 uppercase font-bold border-b border-slate-800 pb-1">
                    Visitor Dynamics &amp; Feedback Loops:
                  </div>

                  {/* Loop 1: Impact */}
                  <div className="text-rose-300 flex items-start gap-1.5 leading-tight">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-400 mt-0.5" />
                    <span>
                      <strong className="font-bold uppercase text-rose-200">Impact:</strong> Travelers use local resources, ↑ waste, ↑ energy &amp; emissions, traffic impacts wildlife.
                    </span>
                  </div>

                  {/* Loop 2: Fees */}
                  <div className="text-emerald-300 flex items-start gap-1.5 leading-tight">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                    <span>
                      <strong className="font-bold uppercase text-emerald-200">Fees:</strong> Tourist tax &amp; MPA / Park Fees reinvested directly into conservation.
                    </span>
                  </div>

                  {/* Loop 3: Direct Money Flow */}
                  <div className="text-amber-300 flex items-start gap-1.5 leading-tight">
                    <DollarSign className="h-3.5 w-3.5 shrink-0 text-amber-400 mt-0.5" />
                    <span>
                      <strong className="font-bold uppercase text-amber-200">Direct Money:</strong> Cash payments to local providers for tours, homestays, crafts &amp; F&amp;B.
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Interactive Detail Inspector Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={detail.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-5 md:p-6 space-y-4 shadow-xl"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700 pb-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">
                  {detail.acronym || detail.category}
                </span>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  Selected System Element Deep Dive
                </span>
              </div>
              <h4 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                {detail.title}
              </h4>
            </div>
            <span className="text-xs text-sky-400 font-sans italic">
              {detail.subtitle}
            </span>
          </div>

          {/* Body Description */}
          <p className="text-xs text-slate-200 font-sans leading-relaxed">
            {detail.description}
          </p>

          {/* Grid Information Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            
            {/* Box 1: Key Inputs */}
            <div className="bg-slate-900/80 border border-slate-700/60 p-3.5 rounded-xl space-y-1.5">
              <span className="text-[9.5px] font-mono font-bold text-sky-400 uppercase tracking-wider block">
                Primary Inputs &amp; Drivers
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300 font-sans">
                {detail.inputs.map((inp, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-sky-400 font-bold">•</span>
                    <span>{inp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 2: Key Outputs */}
            <div className="bg-slate-900/80 border border-slate-700/60 p-3.5 rounded-xl space-y-1.5">
              <span className="text-[9.5px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                Key Outputs &amp; Deliverables
              </span>
              <ul className="space-y-1 text-[11px] text-slate-300 font-sans">
                {detail.outputs.map((out, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box 3: Key Players */}
            <div className="bg-slate-900/80 border border-slate-700/60 p-3.5 rounded-xl space-y-1.5">
              <span className="text-[9.5px] font-mono font-bold text-amber-400 uppercase tracking-wider block">
                Key Stakeholders &amp; Actors
              </span>
              <p className="text-[11px] text-slate-300 font-sans leading-snug">
                {detail.keyPlayers}
              </p>
            </div>

            {/* Box 4: Financing Mechanism */}
            <div className="bg-slate-900/80 border border-slate-700/60 p-3.5 rounded-xl space-y-1.5">
              <span className="text-[9.5px] font-mono font-bold text-purple-400 uppercase tracking-wider block">
                Financing &amp; Capital Flow
              </span>
              <p className="text-[11px] text-slate-300 font-sans leading-snug">
                {detail.financingMechanism}
              </p>
            </div>

          </div>

          {/* Sustainability Controls Footer */}
          <div className="bg-slate-900/90 border border-slate-700/80 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono text-[10.5px]">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Sustainability Safeguards &amp; Controls:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {detail.sustainabilityControls.map((ctrl, idx) => (
                <span key={idx} className="bg-slate-800 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-lg text-[10.5px] font-sans">
                  ✓ {ctrl}
                </span>
              ))}
            </div>
          </div>

        </motion.div>
      </AnimatePresence>

    </div>
  );
}
