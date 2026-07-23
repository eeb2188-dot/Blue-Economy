import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  DollarSign, 
  ArrowRight, 
  Info, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle, 
  Activity, 
  HelpCircle,
  HelpCircle as HelpIcon,
  Coins,
  Droplet,
  Settings,
  Scale
} from 'lucide-react';

type SystemType = 'all' | 'traditional' | 'semi-intensive' | 'intensive';

interface NewValueChainNode {
  id: string;
  label: string;
  subtitle?: string;
  shape: 'rectangle' | 'cloud' | 'diamond' | 'circle' | 'pill';
  x: number;
  y: number;
  description: string;
  traditionalRole: string;
  semiIntensiveRole: string;
  intensiveRole: string;
  inputsOutputs: string;
  systemAvailability: {
    traditional: boolean;
    'semi-intensive': boolean;
    intensive: boolean;
  };
}

const newValueChainNodes: NewValueChainNode[] = [
  {
    id: 'adb_fund',
    label: 'ADB Project',
    subtitle: '$93M Sovereign Loan',
    shape: 'cloud',
    x: 130,
    y: 65,
    description: 'ADB $93 million loan to improve infrastructure for sustainable shrimp aquaculture, targeting ~35,000 smallholders across seven provinces, including 7,000 women.',
    traditionalRole: 'Not directly involved in individual extensive farms, but funds national capacity and research.',
    semiIntensiveRole: 'Indirectly supports semi-intensive farm infrastructure and regional water channels.',
    intensiveRole: 'Provides broader national infrastructure and biosecurity baselines that intensive clusters benefit from.',
    inputsOutputs: 'Inputs: Multilateral capital. Outputs: Public infrastructure development funds.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'kkp_ministry',
    label: 'KKP Ministry',
    subtitle: 'Marine & Fisheries',
    shape: 'rectangle',
    x: 290,
    y: 65,
    description: 'Ministry of Marine Affairs and Fisheries (KKP) of Indonesia. Receives multilateral sovereign funding, coordinates sustainable aquaculture, and channels funds to national hatcheries and local shrimp farms.',
    traditionalRole: 'Provides public training, subsidized seed, and coastal rehabilitation support.',
    semiIntensiveRole: 'Co-develops regional infrastructure, irrigation channels, and cooperative training.',
    intensiveRole: 'Regulates licensing, environmental compliance, and monitors disease reporting standards.',
    inputsOutputs: 'Inputs: Sovereign budget, ADB loans. Outputs: Sector funding, infrastructure investments.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'hatchery_local',
    label: 'Local Hatchery',
    subtitle: 'Regional Private',
    shape: 'rectangle',
    x: 130,
    y: 160,
    description: 'Privately operated local hatcheries breeding shrimp post-larvae customized for regional pond conditions.',
    traditionalRole: 'Sometimes sourced if wild seed is unavailable, but traditional farmers usually prefer the lowest cost local channels.',
    semiIntensiveRole: 'Main seed source. Provides a good balance of survival rate and affordable pricing for local farmers.',
    intensiveRole: 'Frequently used in combination with international hatcheries, provided they offer certified disease screening (PCR testing).',
    inputsOutputs: 'Inputs: Local broodstock, commercial hatch feeds. Outputs: Sized post-larvae batches.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'hatchery_national',
    label: 'National Hatchery',
    subtitle: 'Government Centers',
    shape: 'rectangle',
    x: 130,
    y: 240,
    description: 'State-run hatchery programs designed to support smallholders and promote aquaculture development.',
    traditionalRole: 'Primary source of hatchery-reared seed. Often distributed through government subsidy programs to support coastal communities.',
    semiIntensiveRole: 'Actively used as a reliable, subsidized, or certified baseline seed source.',
    intensiveRole: 'Seldom utilized. Commercial operations demand higher throughput and custom genetic strains than public hatcheries typically offer.',
    inputsOutputs: 'Inputs: Public sector research strains, state-funded facilities. Outputs: Subsidized post-larvae.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'seed_node',
    label: 'Seed',
    subtitle: 'Post-Larvae Phase',
    shape: 'rectangle',
    x: 310,
    y: 160,
    description: 'The critical early life-stage of shrimp (Post-Larvae or PL) prepared for stocking in grow-out ponds.',
    traditionalRole: 'Low density stocking (e.g., <5 PL/m²). Sourced mostly from national or cheap local hatcheries, resulting in highly variable survival rates.',
    semiIntensiveRole: 'Moderate density stocking (e.g., 10-30 PL/m²). Sorted, acclimated, and tested before stocking.',
    intensiveRole: 'High-density stocking (e.g., >80 PL/m²). Requires advanced acclimatization systems, SPF certification, and intensive health testing.',
    inputsOutputs: 'Inputs: Acclimation tanks, salinized water. Outputs: Stocking-ready post-larvae (PL).',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'self_fund',
    label: 'Self Fund',
    subtitle: 'Owner Equity',
    shape: 'cloud',
    x: 440,
    y: 65,
    description: 'Internal capital, retained earnings, or informal family/community pools used to fund farm activities.',
    traditionalRole: 'The primary source of funding (almost 100%) for traditional extensive farmers.',
    semiIntensiveRole: 'Co-finances pond preparation, feed, and seed alongside micro-credit.',
    intensiveRole: 'Contributes to equity, but represents a smaller portion of overall capital than external commercial debt.',
    inputsOutputs: 'Inputs: Retained earnings, cash savings. Outputs: Self-sufficient operational runway.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'outside_fund',
    label: 'Outside Fundings / Loans',
    subtitle: 'Debt & Micro-credit',
    shape: 'cloud',
    x: 580,
    y: 65,
    description: 'External financial capital sourced from micro-finance institutions, banks, or corporate supply-chain agreements.',
    traditionalRole: 'Rarely accessible due to strict collateral requirements and lack of formal financial records.',
    semiIntensiveRole: 'Provides essential credit for seasonal inputs like pellet feeds and local private hatchery seed.',
    intensiveRole: 'Primary capital source for massive Capex (HDPE lining, automated aerator) and high Opex cycles.',
    inputsOutputs: 'Inputs: Credit lines, bank debt, supply-chain prepayments. Outputs: Operational cash flow, equipment funding.',
    systemAvailability: { traditional: false, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'feed_node',
    label: 'Feed + Fertilizer',
    subtitle: 'Nutrition Input',
    shape: 'diamond',
    x: 230,
    y: 360,
    description: 'The organic or commercial inputs used to nourish the shrimp throughout the cultivation lifecycle.',
    traditionalRole: 'No commercial feeds used. Farmers rely solely on natural pond ecology, occasionally adding cheap local organic fertilizers.',
    semiIntensiveRole: 'Balanced approach using organic fertilizers to bloom natural food (plankton) supplemented by mid-tier pellet feeds.',
    intensiveRole: 'High-protein commercial pellet feeds administered via automated feeders. No reliance on natural pond fertility.',
    inputsOutputs: 'Inputs: Formulated pellets, organic pond fertilizers. Outputs: Feed conversion ratio (FCR) tracking logs.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'disease_treatment',
    label: 'Disease Treatment',
    subtitle: 'Antibiotics & Water Change',
    shape: 'rectangle',
    x: 240,
    y: 490,
    description: 'Management protocols for preventing and treating shrimp pathogens (e.g., White Spot Disease, EMS).',
    traditionalRole: 'No chemical treatments or antibiotics. Farmers rely entirely on natural water exchange through tidal movements.',
    semiIntensiveRole: 'Probiotics, lime, and periodic water exchange. Minimal and controlled antibiotic application is occasionally used.',
    intensiveRole: 'Advanced bio-security systems, scheduled probiotics, strict water filtration, and designated quarantine/antibiotic treatment protocols.',
    inputsOutputs: 'Inputs: Probiotics, water conditioners, PCR diagnostics. Outputs: Biosecure disease-resistant water column.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'shrimp_farm',
    label: 'Shrimp Farm',
    subtitle: 'Pond Cultivation',
    shape: 'rectangle',
    x: 520,
    y: 280,
    description: 'The grow-out pond ecosystem where shrimp are cultivated from post-larvae to market-ready sizes.',
    traditionalRole: 'Conducted in extensive earthen ponds. Zero aeration, low capital, low stocking density, and natural tidal water changes.',
    semiIntensiveRole: 'Utilizes plastic-lined or earthen ponds with partial mechanical aeration (paddlewheels) and structured feeding regimes.',
    intensiveRole: 'Fully plastic-lined (HDPE) circular or square ponds with continuous automated aeration, auto-feeders, and continuous water-quality telemetry.',
    inputsOutputs: 'Inputs: Post-larvae, feed, energy for aeration, fresh/sea water. Outputs: Harvested whole shrimp.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'waste_management',
    label: 'Waste Management',
    subtitle: 'Effluent Treatment',
    shape: 'rectangle',
    x: 520,
    y: 480,
    description: 'Systems for processing wastewater and pond sludge before discharging back into local estuaries or seas.',
    traditionalRole: 'Non-existent. Earthen ponds naturally assimilate organic loads, but high-density runoffs can accumulate over time.',
    semiIntensiveRole: 'Basic sedimentation and settling basins to filter out large organic particles before water discharge.',
    intensiveRole: 'Mandatory specialized wastewater treatment plants (WWTP) featuring sediment ponds, aerated basins, and chemical treatment.',
    inputsOutputs: 'Inputs: Toxic pond sludge, raw effluent. Outputs: Clean discharged water, stabilized sludge.',
    systemAvailability: { traditional: false, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'local_processing',
    label: 'Local Processing',
    subtitle: 'Salted & Crackers',
    shape: 'rectangle',
    x: 780,
    y: 90,
    description: 'Cottage industries processing surplus or sub-export grade shrimp into traditional products like salted shrimp, paste, or crackers.',
    traditionalRole: 'Primary value-add channel. Traditional harvests are often small or inconsistent, making them perfect for artisanal home industries.',
    semiIntensiveRole: 'Utilized as a secondary channel for lower-grade or damaged shrimp during harvest.',
    intensiveRole: 'Virtually never used. Intensive farms are optimized solely for high-volume cold-chain exports.',
    inputsOutputs: 'Inputs: Fresh raw shrimp, salt, starch, drying racks. Outputs: Salted shrimp, shrimp paste, artisanal crackers.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: false }
  },
  {
    id: 'processors',
    label: 'Industrial Processors',
    subtitle: 'Freezing & Peeling Plants',
    shape: 'rectangle',
    x: 780,
    y: 190,
    description: 'Commercial processing facilities specializing in grading, peeling, de-veining, and cold storage.',
    traditionalRole: 'Rarely accessed directly. Traditional shrimp is occasionally aggregated by middlemen and sold here, but quality criteria are hard to meet.',
    semiIntensiveRole: 'Key outlet. Farmers sell aggregated harvests through cooperatives or directly to plants based on size counts.',
    intensiveRole: 'Direct, integrated integration. Processing plants buy the entire harvest of intensive farms immediately to maintain strict cold chains.',
    inputsOutputs: 'Inputs: Whole fresh shrimp, processing ice, potable water. Outputs: Grade-A frozen shrimp packs (HACCP certified).',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'exporters',
    label: 'Exporters',
    subtitle: 'Global Cold Chain',
    shape: 'rectangle',
    x: 930,
    y: 190,
    description: 'International trading houses and exporters managing cold cargo containers and international compliance certificates.',
    traditionalRole: 'No direct access. Traditional shrimp is excluded from direct international export due to trace biosecurity and size consistency constraints.',
    semiIntensiveRole: 'Significant volume enters export channels after processing, packaged under international eco-labels and health certs.',
    intensiveRole: 'Primary target destination. Over 90% of intensive production is directly exported to high-value markets (US, Japan, EU).',
    inputsOutputs: 'Inputs: Frozen certified shrimp containers. Outputs: International shipments with full traceability documentation.',
    systemAvailability: { traditional: false, 'semi-intensive': true, intensive: true }
  },
  {
    id: 'middleman',
    label: 'Middleman / Collector',
    subtitle: 'Local Aggregators',
    shape: 'rectangle',
    x: 780,
    y: 310,
    description: 'Local traders who travel to remote coastal ponds to buy fresh shrimp, providing immediate cash liquidity.',
    traditionalRole: 'The absolute lifeblood of the traditional system. Farmers depend entirely on middlemen to buy their small, isolated harvests.',
    semiIntensiveRole: 'Frequently used by smaller semi-intensive farmers who are not part of an active agricultural cooperative.',
    intensiveRole: 'Bypassed entirely. Intensive farms contract directly with large processors to avoid middleman margin cuts.',
    inputsOutputs: 'Inputs: Cash, transport boxes with ice. Outputs: Consolidated raw shrimp batches sold to processors or wet markets.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: false }
  },
  {
    id: 'end_customer',
    label: 'End Customer',
    subtitle: 'Domestic & Regional Markets',
    shape: 'rectangle',
    x: 840,
    y: 420,
    description: 'Domestic buyers, local supermarkets, traditional wet markets, and domestic seafood culinary outlets.',
    traditionalRole: 'Primary destination for fresh, un-frozen shrimp. Traditional shrimp is highly prized in local culinary markets for its natural taste.',
    semiIntensiveRole: 'Supplies a significant percentage of national domestic seafood consumption alongside exports.',
    intensiveRole: 'Negligible local supply. Only low-grade rejects from export processing plants reach local domestic consumers.',
    inputsOutputs: 'Inputs: Retailed fresh or frozen shrimp. Outputs: Human consumption, culinary utilization.',
    systemAvailability: { traditional: true, 'semi-intensive': true, intensive: true }
  }
];

export default function ShrimpValueChainVisual() {
  const [activeSystem, setActiveSystem] = useState<SystemType>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('shrimp_farm');

  const selectedNode = newValueChainNodes.find(n => n.id === selectedNodeId) || null;

  // Render SVG connection lines based on active system
  const renderValueChainConnections = () => {
    // Colors based on whiteboard:
    // Traditional: Blue (#3b82f6)
    // Semi-Intensive: Orange (#f97316)
    // Intensive: Green (#22c55e)

    const isTrad = activeSystem === 'all' || activeSystem === 'traditional';
    const isSemi = activeSystem === 'all' || activeSystem === 'semi-intensive';
    const isInten = activeSystem === 'all' || activeSystem === 'intensive';

    return (
      <g>
        {/* ==================== TRADITIONAL CONNECTIONS (BLUE) ==================== */}
        {isTrad && (
          <g opacity={activeSystem === 'traditional' ? 1.0 : activeSystem === 'all' ? 0.6 : 0.15} className="transition-opacity duration-300">
            {/* National Hatchery -> Seed */}
            <path d="M 195,240 Q 250,210 295,180" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_18s_linear_infinite]" />
            {/* Seed -> Shrimp Farm */}
            <path d="M 375,160 Q 420,200 500,260" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_18s_linear_infinite]" />
            {/* Self Fund -> Shrimp Farm */}
            <path d="M 440,110 Q 450,190 505,260" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_18s_linear_infinite]" />
            
            {/* Feed + Fertilizer -> Shrimp Farm (Natural only) */}
            <path d="M 295,360 Q 410,320 500,285" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5,4" className="animate-[dash_18s_linear_infinite]" />

            {/* Shrimp Farm -> Local Processing */}
            <path d="M 585,260 Q 640,180 715,110" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_20s_linear_infinite]" />
            {/* Shrimp Farm -> Middleman */}
            <path d="M 585,280 Q 680,295 715,310" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_20s_linear_infinite]" />
            {/* Shrimp Farm -> End Customer */}
            <path d="M 585,300 Q 670,410 775,420" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_20s_linear_infinite]" />
            
            {/* Middleman -> End Customer */}
            <path d="M 780,331 L 815,399" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Middleman -> Processors (Minor) */}
            <path d="M 780,289 L 780,211" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
          </g>
        )}

        {/* ==================== SEMI-INTENSIVE CONNECTIONS (ORANGE) ==================== */}
        {isSemi && (
          <g opacity={activeSystem === 'semi-intensive' ? 1.0 : activeSystem === 'all' ? 0.7 : 0.1} className="transition-opacity duration-300">
            {/* Local Hatchery -> Seed */}
            <path d="M 195,160 L 245,160" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* National Hatchery -> Seed */}
            <path d="M 195,240 Q 250,210 295,180" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Seed -> Shrimp Farm */}
            <path d="M 375,160 Q 440,210 500,270" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            
            {/* Self Fund -> Shrimp Farm */}
            <path d="M 440,110 Q 465,195 510,265" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Outside Fundings / Loans -> Shrimp Farm */}
            <path d="M 580,110 Q 565,195 525,265" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            
            {/* Feed + Fertilizer -> Shrimp Farm */}
            <path d="M 295,360 Q 420,330 500,288" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Disease Treatment -> Shrimp Farm */}
            <path d="M 305,490 Q 420,440 505,305" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />

            {/* Shrimp Farm -> Processors */}
            <path d="M 585,270 Q 660,240 715,210" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Shrimp Farm -> Middleman */}
            <path d="M 585,285 Q 680,300 715,315" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Shrimp Farm -> Waste Management */}
            <path d="M 510,311 L 510,449" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />

            {/* Processors -> Exporters */}
            <path d="M 845,190 L 865,190" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
            {/* Processors -> End Customer */}
            <path d="M 830,211 Q 850,310 840,399" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
          </g>
        )}

        {/* ==================== INTENSIVE CONNECTIONS (GREEN) ==================== */}
        {isInten && (
          <g opacity={activeSystem === 'intensive' ? 1.0 : activeSystem === 'all' ? 0.7 : 0.1} className="transition-opacity duration-300">
            {/* National Hatchery -> Seed */}
            <path d="M 195,240 Q 250,210 295,180" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            {/* Local Hatchery -> Seed */}
            <path d="M 195,160 L 245,160" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            {/* Seed -> Shrimp Farm */}
            <path d="M 375,160 Q 450,220 500,275" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            
            {/* Self Fund -> Shrimp Farm */}
            <path d="M 440,110 Q 480,200 515,270" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            {/* Outside Fundings / Loans -> Shrimp Farm */}
            <path d="M 580,110 Q 550,200 520,270" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            
            {/* Feed -> Shrimp Farm */}
            <path d="M 295,360 Q 430,340 500,292" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            {/* Disease Treatment -> Shrimp Farm */}
            <path d="M 305,490 Q 420,440 510,310" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            {/* Shrimp Farm -> Waste Management */}
            <path d="M 530,311 L 530,449" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_12s_linear_infinite]" />

            {/* Shrimp Farm -> Processors */}
            <path d="M 585,275 Q 670,240 715,205" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
            
            {/* Processors -> Exporters */}
            <path d="M 845,190 L 865,190" fill="none" stroke="#16a34a" strokeWidth="3" strokeDasharray="5,4" className="animate-[dash_10s_linear_infinite]" />
          </g>
        )}

        {/* ==================== SOVEREIGN PUBLIC SECTOR CONNECTIONS (INDIGO) ==================== */}
        <g opacity={1.0} className="transition-opacity duration-300">
          {/* ADB -> KKP: Loan Disbursement */}
          <path d="M 175,55 Q 200,42 224,55" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
          <text x="200" y="38" textAnchor="middle" className="text-[7px] font-mono fill-indigo-600 font-extrabold">Disburse</text>

          {/* KKP -> ADB: Sovereign Repayment */}
          <path d="M 224,75 Q 200,88 175,75" fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="5,4" className="animate-[dash_20s_linear_infinite]" />
          <text x="200" y="94" textAnchor="middle" className="text-[7px] font-mono fill-indigo-400 font-extrabold">Repay</text>

          {/* KKP -> National Hatchery: Public Spending */}
          <path d="M 235,80 Q 150,120 135,220" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
          <text x="175" y="115" textAnchor="middle" className="text-[7px] font-mono fill-indigo-600 font-extrabold" transform="rotate(-30 175 115)">Gov Spend</text>

          {/* KKP -> Shrimp Farm: Infrastructure & Support */}
          <path d="M 345,85 Q 400,150 480,260" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="5,4" className="animate-[dash_15s_linear_infinite]" />
          <text x="410" y="150" textAnchor="middle" className="text-[7px] font-mono fill-indigo-600 font-extrabold" transform="rotate(35 410 150)">Farm Support</text>
        </g>
      </g>
    );
  };

  return (
    <div className="space-y-6" id="shrimp-supply-flowchart-card">
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        
        {/* Flowchart Header */}
        <div className="border-b border-slate-100 p-6 bg-slate-50/50">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-sky-50 text-sky-700 font-mono text-[9px] font-bold rounded-md border border-sky-150 uppercase tracking-wider">
                  Interactive Modeling
                </span>
                <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                  <Sparkles className="h-3 w-3 animate-pulse" />
                  Whiteboard Translation
                </span>
              </div>
              <h4 className="text-base font-serif font-black text-slate-900 tracking-tight">
                Shrimp Supply & Value Chain Flowchart
              </h4>
              <p className="text-[11.5px] text-slate-500 font-sans leading-relaxed max-w-3xl">
                This diagram maps the supply networks, seed hatcheries, funding sources, operational inputs, grow-out types, and post-harvest outlets, fully reflecting traditional, semi-intensive, and intensive system scales.
              </p>
            </div>

            {/* System Filter Tabs */}
            <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 max-w-fit shrink-0">
              <button
                onClick={() => { setActiveSystem('all'); }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeSystem === 'all' 
                    ? 'bg-slate-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Systems
              </button>
              <button
                onClick={() => { setActiveSystem('traditional'); }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSystem === 'traditional' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Traditional
              </button>
              <button
                onClick={() => { setActiveSystem('semi-intensive'); }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSystem === 'semi-intensive' 
                    ? 'bg-orange-600 text-white shadow-sm' 
                    : 'text-slate-600 hover:text-orange-600'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                Semi-Intensive
              </button>
              <button
                onClick={() => { setActiveSystem('intensive'); }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSystem === 'intensive' 
                    ? 'bg-green-600 text-white shadow-sm' 
                    : 'text-slate-600 hover:text-green-600'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Intensive
              </button>
            </div>
          </div>

          {/* Quick Stats Badges based on selected system */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-5 pt-4 border-t border-slate-150/70">
            <div className={`p-3 rounded-2xl border transition-all duration-300 ${
              activeSystem === 'traditional' ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50/30 border-slate-150'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Traditional System</span>
                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 font-mono text-[9px] font-black rounded-md">0 - 20M IDR</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1">Extensive earthen ponds, self-funded, relying on natural tidal water and organic feed channels.</p>
            </div>

            <div className={`p-3 rounded-2xl border transition-all duration-300 ${
              activeSystem === 'semi-intensive' ? 'bg-orange-50/50 border-orange-200' : 'bg-slate-50/30 border-slate-150'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Semi-Intensive System</span>
                <span className="px-1.5 py-0.5 bg-orange-100 text-orange-800 font-mono text-[9px] font-black rounded-md">~20 - 100M IDR</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1">Partial mechanical aeration, localized private hatcheries, combined fertilizer and pellet feed regime.</p>
            </div>

            <div className={`p-3 rounded-2xl border transition-all duration-300 ${
              activeSystem === 'intensive' ? 'bg-green-50/50 border-green-200' : 'bg-slate-50/30 border-slate-150'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Intensive System</span>
                <span className="px-1.5 py-0.5 bg-green-100 text-green-800 font-mono text-[9px] font-black rounded-md">&gt; 100M IDR</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1">HDPE plastic-lined ponds, automated feeding & aeration, certified SPF seed, mandatory bio-security.</p>
            </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="min-h-[520px]">
          
          {/* Interactive SVG Diagram Canvas */}
          <div className="p-6 bg-slate-950/[0.015] flex items-center justify-center overflow-hidden relative select-none w-full">
            
            {/* Whiteboard Overlay Badge */}
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs border border-slate-200 px-3 py-1.5 rounded-xl shadow-3xs text-[9px] font-mono text-slate-500 flex flex-col gap-1 max-w-[190px] z-10">
              <span className="font-extrabold uppercase tracking-wider text-slate-800 block border-b border-slate-100 pb-1 mb-0.5">
                Diagram Legend
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-blue-500 inline-block shrink-0"></span>
                <span className="font-bold text-blue-900">Traditional Track</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-orange-500 inline-block shrink-0"></span>
                <span className="font-bold text-orange-900">Semi-Intensive Track</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-green-500 inline-block shrink-0"></span>
                <span className="font-bold text-green-900">Intensive Track</span>
              </div>
              <div className="text-[8px] text-slate-400 border-t border-slate-100 pt-1 mt-0.5 leading-tight">
                Click any node box to highlight and focus.
              </div>
            </div>

            {/* SVG Canvas wrapper */}
            <div className="w-full overflow-x-auto scrollbar-thin py-4">
              <svg 
                viewBox="20 10 990 540" 
                className="w-full h-auto min-w-[850px] block"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Connections (rendered below nodes) */}
                {renderValueChainConnections()}

                {/* Draw Node Elements */}
                {newValueChainNodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isNodeAvailable = 
                    activeSystem === 'all' || 
                    (activeSystem === 'traditional' && node.systemAvailability.traditional) ||
                    (activeSystem === 'semi-intensive' && node.systemAvailability['semi-intensive']) ||
                    (activeSystem === 'intensive' && node.systemAvailability.intensive);

                  // Node color configurations
                  let fill = "fill-white stroke-slate-300";
                  let titleColor = "fill-slate-800";
                  let subColor = "fill-slate-400";
                  let strokeWidth = 1.2;

                  if (isSelected) {
                    fill = "fill-slate-900 stroke-slate-800";
                    titleColor = "fill-white";
                    subColor = "fill-slate-300";
                    strokeWidth = 2;
                  } else if (!isNodeAvailable) {
                    // Dim unavailable nodes in current filter
                    fill = "fill-slate-50/40 stroke-slate-200/50";
                    titleColor = "fill-slate-300";
                    subColor = "fill-slate-200";
                  } else {
                    // Standard styled categories
                    if (node.id.includes('hatchery') || node.id === 'seed_node') {
                      fill = "fill-sky-50/60 stroke-sky-200 hover:fill-sky-100/70";
                    } else if (node.id === 'self_fund' || node.id === 'outside_fund') {
                      fill = "fill-indigo-50/50 stroke-indigo-150 hover:fill-indigo-100/60";
                    } else if (node.id === 'feed_node') {
                      fill = "fill-amber-50/50 stroke-amber-200 hover:fill-amber-100/60";
                    } else if (node.id === 'disease_treatment') {
                      fill = "fill-rose-50/50 stroke-rose-200 hover:fill-rose-100/60";
                    } else if (node.id === 'shrimp_farm') {
                      fill = "fill-slate-50 stroke-slate-350 hover:fill-slate-100";
                    } else if (node.id === 'waste_management') {
                      fill = "fill-teal-50/50 stroke-teal-200 hover:fill-teal-100/60";
                    } else if (node.id === 'local_processing') {
                      fill = "fill-purple-50/50 stroke-purple-200 hover:fill-purple-100/60";
                    } else if (node.id === 'processors') {
                      fill = "fill-emerald-50/50 stroke-emerald-200 hover:fill-emerald-100/60";
                    } else if (node.id === 'exporters') {
                      fill = "fill-emerald-50 stroke-emerald-300 hover:fill-emerald-100";
                    } else if (node.id === 'middleman') {
                      fill = "fill-amber-50/40 stroke-amber-200/80 hover:fill-amber-100/50";
                    } else if (node.id === 'end_customer') {
                      fill = "fill-blue-50/45 stroke-blue-200/80 hover:fill-blue-100/50";
                    }
                  }

                  // Handle different shape layouts (Rectangle vs Diamond vs Cloud)
                  return (
                    <g 
                      key={node.id} 
                      className={`cursor-pointer transition-all duration-300 ${!isNodeAvailable ? 'opacity-40 hover:opacity-75' : ''}`}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      {/* Selected Outline Ring */}
                      {isSelected && (
                        <rect 
                          x={node.x - 72} 
                          y={node.y - 23} 
                          width="144" 
                          height="46" 
                          rx="10" 
                          className="fill-none stroke-slate-900/10" 
                          strokeWidth="5"
                        />
                      )}

                      {node.shape === 'cloud' ? (
                        // Cloud representation for Funding
                        <g>
                          <path 
                            d={`M ${node.x - 45} ${node.y + 10} 
                               C ${node.x - 65} ${node.y + 10}, ${node.x - 65} ${node.y - 15}, ${node.x - 45} ${node.y - 15}
                               C ${node.x - 45} ${node.y - 30}, ${node.x - 15} ${node.y - 35}, ${node.x} ${node.y - 20}
                               C ${node.x + 15} ${node.y - 35}, ${node.x + 45} ${node.y - 30}, ${node.x + 45} ${node.y - 15}
                               C ${node.x + 65} ${node.y - 15}, ${node.x + 65} ${node.y + 10}, ${node.x + 45} ${node.y + 10}
                               Z`}
                            className={`transition-all duration-200 ${fill}`}
                            strokeWidth={strokeWidth}
                          />
                        </g>
                      ) : node.shape === 'diamond' ? (
                        // Diamond shape for Feed
                        <polygon 
                          points={`${node.x},${node.y - 28} ${node.x + 72},${node.y} ${node.x},${node.y + 28} ${node.x - 72},${node.y}`}
                          className={`transition-all duration-200 ${fill}`}
                          strokeWidth={strokeWidth}
                        />
                      ) : (
                        // Standard Rectangle Node
                        <rect 
                          x={node.x - 66} 
                          y={node.y - 20} 
                          width="132" 
                          height="40" 
                          rx="8" 
                          className={`transition-all duration-200 ${fill}`}
                          strokeWidth={strokeWidth}
                        />
                      )}

                      {/* Title Text */}
                      <text
                        x={node.x}
                        y={node.shape === 'diamond' ? node.y - 3 : node.y - 2}
                        textAnchor="middle"
                        className={`text-[10px] font-sans font-bold ${titleColor} pointer-events-none select-none`}
                      >
                        {node.label}
                      </text>

                      {/* Subtitle / Spec Text */}
                      {node.subtitle && (
                        <text
                          x={node.x}
                          y={node.shape === 'diamond' ? node.y + 10 : node.y + 11}
                          textAnchor="middle"
                          className={`text-[8.5px] font-mono font-medium ${subColor} pointer-events-none select-none`}
                        >
                          {node.subtitle}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
