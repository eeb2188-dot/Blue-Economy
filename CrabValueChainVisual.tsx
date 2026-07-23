import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  DollarSign, 
  ArrowRight, 
  Info, 
  Settings, 
  Compass, 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  HelpCircle,
  Award
} from 'lucide-react';

interface ValueChainNode {
  id: string;
  label: string;
  type: 'harvest' | 'coop' | 'governance' | 'processing' | 'market' | 'enabler';
  activity: string;
  x: number;
  y: number;
  description: string;
  inputs: string;
  outputs: string;
  finance: string;
  note?: string;
}

const valueChainNodes: ValueChainNode[] = [
  {
    id: 'fisherman',
    label: 'Fisherman (Capture)',
    type: 'harvest',
    activity: 'Catch & Sort',
    x: 180,
    y: 130,
    description: 'Artisanal coastal fishers harvesting wild crabs (both Blue Swimming Crabs and Mud Crabs) using traditional traps and selective gillnets in marine and mangrove areas.',
    inputs: 'Physical inputs like vessel maintenance, marine fuel, ice blocks, and net/trap preparation.',
    outputs: 'Raw, freshly harvested whole crabs graded by size and shell hardness on-deck.',
    finance: 'Receives operational loans & equipment pre-financing from Cooperatives, traditional middlemen (pengumpul), or formal government credit lines (KUR / LPMUKP).'
  },
  {
    id: 'farmer',
    label: 'Farmer (Aquaculture)',
    type: 'harvest',
    activity: 'Silvofishery Cultivation',
    x: 180,
    y: 270,
    description: 'Smallholder aquaculturists rearing mud crabs in silvofishery ponds integrated with mangrove ecosystems, promoting ecological restoration.',
    inputs: 'Wild-caught crablets/seed, mangrove-friendly feeds, and pond maintenance equipment.',
    outputs: 'Premium cultured mud crabs harvested at high weight and optimal carapace size.',
    finance: 'Pre-financed by Cooperatives, traditional self-funding/middlemen networks, or formal state revolving funds (KUR / LPMUKP).'
  },
  {
    id: 'corp',
    label: 'Fisheries Public Corp (Perum Perindo)',
    type: 'enabler',
    activity: 'State-Backed Support',
    x: 420,
    y: 40,
    description: 'Indonesian State-Owned Fisheries Public Corporation facilitating structural capital, technology transfer, and national fishery infrastructure.',
    inputs: 'National development funds, policy directives, and marine extension services.',
    outputs: 'Micro-credit lines, fisherman technical training programs, and cold chain infrastructure.',
    finance: 'Distributes formal state credit lines to cooperatives and provides direct loan lines to government-owned mini plants to support processing capacity.'
  },
  {
    id: 'coop',
    label: 'Cooperative / Local Group',
    type: 'coop',
    activity: 'Aggregate & Pre-Finance',
    x: 420,
    y: 200,
    description: 'The central hub of the local crab economy. Aggregates community catch/harvest, manages local cold chain preservation, handles bulk sales contracts, and monitors local socio-ecological standards.',
    inputs: 'Raw catches from fishers/farmers, state development credits, and training.',
    outputs: 'Consolidated commercial batches of sorted, graded crabs with transaction records.',
    finance: 'Bridges state public capital with micro-entrepreneurs. Distributes loans/equipment to fishers, absorbs market price fluctuations, and enforces fair trade margins.',
    note: 'Co-ops hold formal supplier contracts with local mini plants to stabilize prices.'
  },
  {
    id: 'working_group',
    label: 'Ecology Working Group',
    type: 'governance',
    activity: 'Ecosystem Monitoring',
    x: 420,
    y: 390,
    description: 'A collaborative local governance body dedicated to sustainable harvest levels, mangrove protection, and compliance with national catch sizes.',
    inputs: 'Daily catch data logs, local landings reports, and scientific advice.',
    outputs: 'Conservation compliance logs, habitat health surveys, and ecological certifications.',
    finance: 'Funded through public conservation grants, community development funds, and voluntary cooperative environmental levies.'
  },
  {
    id: 'mini_plant',
    label: 'Mini Plants (Pre-Processors)',
    type: 'processing',
    activity: 'Steam, Strip & Ice',
    x: 660,
    y: 130,
    description: 'Localized shoreline pre-processing units. They immediately steam whole crabs, manually strip meat (especially for Blue Swimming Crabs), sort meat by grade (jumbo, lump, claw), and pack it in ice.',
    inputs: 'Raw whole crabs aggregated from cooperatives or direct markets.',
    outputs: 'Steamed, hand-stripped crab meat packed in sanitary containers and kept on ice.',
    finance: 'Financed by industrial processors, traditional middlemen, state-backed loans for government-owned units, or KUR / LPMUKP formal credit (Indonesian citizen-owned).'
  },
  {
    id: 'market',
    label: 'Local Market / TPI',
    type: 'market',
    activity: 'Auction & Sell',
    x: 660,
    y: 270,
    description: 'Traditional open-air wet markets or official fish landing auction sites (TPI) where non-export-grade and live whole crabs are traded for domestic consumption.',
    inputs: 'Catch or harvest surplus from local fishers, farmers, and cooperatives.',
    outputs: 'Fresh, live whole crabs traded outside industrial pasteurization channels.',
    finance: 'Direct cash transactions; subject to daily supply-and-demand price volatility.'
  },
  {
    id: 'local_buyer',
    label: 'Local Buyer / Consumer',
    type: 'market',
    activity: 'Consume / Micro-SME',
    x: 660,
    y: 390,
    description: 'Domestic households, local restaurants, and seafood eateries sourcing whole crabs for fresh culinary preparation.',
    inputs: 'Whole crabs purchased at local auctions or wet markets.',
    outputs: 'Crab dishes served in coastal tourism clusters and domestic culinary networks.',
    finance: 'Cash-based retail spending supporting immediate local market livelihoods.'
  },
  {
    id: 'processor',
    label: 'Processing Company',
    type: 'processing',
    activity: 'Pasteurize & Package',
    x: 840,
    y: 130,
    description: 'High-capacity industrial processing plants. Performs final quality assurance, hermetically seals crab meat in cans, pasteurizes it to extend shelf life, and manages deep-cold warehouse storage.',
    inputs: 'Chilled, stripped crab meat sourced from shoreline mini plants.',
    outputs: 'Pasteurized, vacuum-sealed canned crab meat certified for international shipping.',
    finance: 'High capital investment. Finances mini-plant operations; receives international trade payments from wholesale buyers.'
  },
  {
    id: 'buyer',
    label: 'Commercial Buyer',
    type: 'processing',
    activity: 'Wholesale & Export Route',
    x: 840,
    y: 270,
    description: 'Major corporate seafood distributors overseeing national wholesale logistics, import compliance, and international shipping contracts.',
    inputs: 'Pasteurized canned crab products from processing companies.',
    outputs: 'Certified export and domestic shipments matching target country quality standards.',
    finance: 'Secures large-scale commercial contracts; orchestrates multi-million dollar transactions.'
  },
  {
    id: 'domestic_sale',
    label: 'Domestic Sale Channels',
    type: 'market',
    activity: 'Premium Retail',
    x: 770,
    y: 390,
    description: 'Metropolitan hypermarkets, premium retail chains, and high-end hotel/restaurant food services across Java and regional capital hubs.',
    inputs: 'Wholesale crab products distributed nationally.',
    outputs: 'Retail-packaged crab meat and luxury culinary offerings.',
    finance: 'Premium commercial margins; local currency trade driving domestic blue economy expansion.'
  },
  {
    id: 'export_sale',
    label: 'Global Export Markets',
    type: 'enabler',
    activity: 'Global Trade Inflow',
    x: 910,
    y: 390,
    description: 'High-value international seafood markets, with a strong focus on China, Japan, and the European Union, making up the bulk of the USD 341.3 million export trade.',
    inputs: 'Premium-grade pasteurized canned crab meat shipped globally.',
    outputs: 'Indonesian seafood featured in international markets and luxury supply chains.',
    finance: 'Generates substantial foreign currency inflows, comprising 98% of the country\'s total crab export revenue (largely shipped out of non-Java ports).'
  },
  {
    id: 'self_funding',
    label: 'Local Self-Funding',
    type: 'enabler',
    activity: 'Owner Capital',
    x: 180,
    y: 500,
    description: 'Traditional self-funding arrangements where coastal fishermen and aquaculturists use personal, household, or family savings to fund immediate vessel, seed, feed, or equipment needs.',
    inputs: 'Personal savings, household assets, and direct sales margins.',
    outputs: 'Immediate working capital to fuel local harvesting operations without high debt burdens.',
    finance: 'Generates a single-direction capital flow directly into harvesting. Highly sustainable but constrained by individual financial capacity.'
  },
  {
    id: 'formal_funding',
    label: 'Formal Credit (KUR/LPMUKP)',
    type: 'enabler',
    activity: 'State Loan Lines',
    x: 420,
    y: 500,
    description: 'State-backed credit facilities and public revolving fund schemes (such as KUR and LPMUKP) aimed at boosting liquidity and structural growth for domestic fishery operations.',
    inputs: 'State budget allocations, bank liquidity, and public policy frameworks.',
    outputs: 'Low-interest credit lines and structured business loans to support local modernization.',
    finance: 'Bidirectional loan pathways: Disburses structured public credit lines directly to Fishermen (Capture), Farmers (Aquaculture), Cooperatives, and Indonesian citizen-owned Mini Plants to optimize liquidity and operational independence. Recovers principal and interest over scheduled durations.'
  },
  {
    id: 'middleman_funding',
    label: 'Middleman',
    type: 'enabler',
    activity: 'Informal Pre-Finance',
    x: 660,
    y: 500,
    description: 'Traditional informal financing networks orchestrated by local middlemen (pengumpul). Middlemen bridge primary crabbers with regional wet markets and coastal mini plants through working capital advances.',
    inputs: 'Advance capital injections from processing lines, local markets, or private savings.',
    outputs: 'Flexible pre-harvest micro-advances, immediate operational cash, and guaranteed supply aggregation.',
    finance: 'Highly integrated bidirectional flow: Cash advances are distributed directly to Fishermen, Farmers, and Mini Plants, which is later cleared upon crab deliveries. Crabs flow from Fishermen/Farmers to middlemen to local markets/mini plants, while sales revenue from markets/mini plants flows back to middlemen and ultimately to crabbers.'
  }
];

export default function CrabValueChainVisual() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('coop');
  const [flowFilter, setFlowFilter] = useState<'all' | 'crabs' | 'money' | 'data'>('all');

  const selectedNode = valueChainNodes.find(n => n.id === selectedNodeId) || null;

  // Render SVG connections
  const renderConnections = () => {
    const isCrabsActive = flowFilter === 'all' || flowFilter === 'crabs';
    const isMoneyActive = flowFilter === 'all' || flowFilter === 'money';
    const isDataActive = flowFilter === 'all' || flowFilter === 'data';

    return (
      <g>
        {/* ==================== 1. Fisherman <-> Cooperative ==================== */}
        {/* Crabs (Blue): Fisherman to Coop */}
        {isCrabsActive && (
          <path 
            d="M 180,120 Q 300,140 405,190" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
          />
        )}
        {/* Money (Green): Coop to Fisherman */}
        {isMoneyActive && (
          <path 
            d="M 405,200 Q 300,165 180,140" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_25s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 2. Farmer <-> Cooperative ==================== */}
        {/* Crabs (Blue): Farmer to Coop */}
        {isCrabsActive && (
          <path 
            d="M 180,260 Q 300,240 405,210" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
          />
        )}
        {/* Money (Green): Coop to Farmer */}
        {isMoneyActive && (
          <path 
            d="M 405,210 Q 300,255 180,280" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_25s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 3. Public Corp <-> Cooperative ==================== */}
        {/* Support/Loans (Green/Orange): Corp to Coop */}
        {isMoneyActive && (
          <path 
            d="M 415,55 L 415,185" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="4,4"
            className="animate-[dash_30s_linear_infinite]"
          />
        )}
        {/* ROI (Green): Coop to Corp */}
        {isMoneyActive && (
          <path 
            d="M 425,185 L 425,55" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="4,4"
            className="animate-[dash_30s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 3b. Public Corp -> Mini Plants ==================== */}
        {/* Loan line (Green): Corp to Mini-Plants (since some are government-owned) */}
        {isMoneyActive && (
          <path 
            d="M 435,45 Q 550,65 655,120" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="4,4"
            className="animate-[dash_25s_linear_infinite]"
          />
        )}

        {/* ==================== 4. Cooperative -> Working Group ==================== */}
        {/* Data (Red): Coop to Working Group */}
        {isDataActive && (
          <path 
            d="M 420,215 L 420,375" 
            fill="none" 
            stroke="#ef4444" 
            strokeWidth="2.5" 
            strokeDasharray="5,5"
            className="animate-[dash_15s_linear_infinite]"
          />
        )}

        {/* ==================== 5. Cooperative <-> Mini Plants ==================== */}
        {/* Crabs (Blue): Coop to Mini Plant */}
        {isCrabsActive && (
          <path 
            d="M 435,195 Q 540,140 645,130" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
          />
        )}
        {/* Money (Green): Mini Plant to Coop */}
        {isMoneyActive && (
          <path 
            d="M 645,140 Q 540,165 435,205" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_25s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 6. Cooperative <-> Market ==================== */}
        {/* Crabs (Blue): Coop to Market */}
        {isCrabsActive && (
          <path 
            d="M 435,205 Q 540,255 645,265" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2" 
            strokeDasharray="6,4"
            className="animate-[dash_22s_linear_infinite]"
          />
        )}
        {/* Money (Green): Market to Coop */}
        {isMoneyActive && (
          <path 
            d="M 645,275 Q 540,285 435,215" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="6,4"
            className="animate-[dash_22s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 7. Fisherman/Farmer -> Market Sweeper ==================== */}
        {/* Crabs (Blue): Fisherman direct to Market */}
        {isCrabsActive && (
          <path 
            d="M 165,140 C 50,220 50,340 180,310 C 270,290 530,295 645,275" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2" 
            strokeDasharray="8,5"
            className="animate-[dash_18s_linear_infinite]"
          />
        )}
        {/* Crabs (Blue): Farmer direct to Market */}
        {isCrabsActive && (
          <path 
            d="M 195,275 L 645,270" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2" 
            strokeDasharray="6,4"
            className="animate-[dash_25s_linear_infinite]"
          />
        )}

        {/* ==================== 8. Mini Plants <-> Processing Company ==================== */}
        {/* Crabs (Blue): Mini Plants to Processor */}
        {isCrabsActive && (
          <path 
            d="M 675,125 L 825,125" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_15s_linear_infinite]"
          />
        )}
        {/* Money (Green): Processor to Mini Plants */}
        {isMoneyActive && (
          <path 
            d="M 825,135 L 675,135" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 9. Processing Company <-> Buyer ==================== */}
        {/* Crabs (Blue): Processor to Buyer */}
        {isCrabsActive && (
          <path 
            d="M 835,145 L 835,255" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_15s_linear_infinite]"
          />
        )}
        {/* Money (Green): Buyer to Processor */}
        {isMoneyActive && (
          <path 
            d="M 845,255 L 845,145" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 10. Buyer <-> Domestic & Export ==================== */}
        {/* Crabs (Blue): Buyer to Domestic */}
        {isCrabsActive && (
          <path 
            d="M 830,280 L 780,375" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2" 
            strokeDasharray="6,4"
            className="animate-[dash_15s_linear_infinite]"
          />
        )}
        {/* Money (Green): Domestic to Buyer */}
        {isMoneyActive && (
          <path 
            d="M 785,375 L 835,280" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="6,4"
            className="animate-[dash_20s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* Crabs (Blue): Buyer to Export */}
        {isCrabsActive && (
          <path 
            d="M 850,280 L 900,375" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_12s_linear_infinite]"
          />
        )}
        {/* Money (Green): Export to Buyer */}
        {isMoneyActive && (
          <path 
            d="M 905,375 L 855,280" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2.5" 
            strokeDasharray="6,4"
            className="animate-[dash_18s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 11. Market <-> Local Buyer ==================== */}
        {/* Crabs (Blue): Market to Local Buyer */}
        {isCrabsActive && (
          <path 
            d="M 655,285 L 655,375" 
            fill="none" 
            stroke="#0284c7" 
            strokeWidth="2" 
            strokeDasharray="5,4"
            className="animate-[dash_20s_linear_infinite]"
          />
        )}
        {/* Money (Green): Local Buyer to Market */}
        {isMoneyActive && (
          <path 
            d="M 665,375 L 665,285" 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            strokeDasharray="5,4"
            className="animate-[dash_20s_linear_infinite]"
            style={{ animationDirection: 'reverse' }}
          />
        )}

        {/* ==================== 12. Capital & Funding Connections ==================== */}
        
        {/* 12a. Local Self-Funding Flows (Green, single direction) */}
        {isMoneyActive && (
          <>
            {/* Self-Funding to Fisherman */}
            <path 
              d="M 180,500 Q 100,315 180,130" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Self-Funding to Farmer */}
            <path 
              d="M 180,500 L 180,270" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Self-Funding to Mini Plants */}
            <path 
              d="M 180,500 Q 420,550 660,130" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_25s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
          </>
        )}

        {/* 12b. Formal Credit (KUR/LPMUKP) Flows (Green, bidirectional) */}
        {isMoneyActive && (
          <>
            {/* Credit to Fisherman (Disbursement) */}
            <path 
              d="M 420,500 Q 240,380 180,130" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Fisherman to Credit (Repayment) */}
            <path 
              d="M 180,130 Q 255,365 420,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
            />

            {/* Credit to Farmer (Disbursement) */}
            <path 
              d="M 420,500 Q 300,420 180,270" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Farmer to Credit (Repayment) */}
            <path 
              d="M 180,270 Q 310,410 420,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
            />

            {/* Credit to Cooperative (Disbursement) */}
            <path 
              d="M 420,500 Q 320,350 420,200" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Cooperative to Credit (Repayment) */}
            <path 
              d="M 420,200 Q 520,350 420,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
            />

            {/* Credit to Mini Plant (Disbursement) */}
            <path 
              d="M 420,500 Q 600,380 660,130" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_25s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Mini Plant to Credit (Repayment) */}
            <path 
              d="M 660,130 Q 585,395 420,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_25s_linear_infinite]"
            />
          </>
        )}

        {/* 12c. Middleman Flows */}
        {/* Crabs Flow from Fisherman/Farmer -> Middleman -> Local Market / Mini Plants (Blue, single direction) */}
        {isCrabsActive && (
          <>
            {/* Fisherman to Middleman */}
            <path 
              d="M 180,130 Q 420,460 660,500" 
              fill="none" 
              stroke="#0284c7" 
              strokeWidth="2" 
              strokeDasharray="6,4"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Farmer to Middleman */}
            <path 
              d="M 180,270 Q 420,480 660,500" 
              fill="none" 
              stroke="#0284c7" 
              strokeWidth="2" 
              strokeDasharray="6,4"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Middleman to Local Market */}
            <path 
              d="M 660,500 Q 580,385 660,270" 
              fill="none" 
              stroke="#0284c7" 
              strokeWidth="2" 
              strokeDasharray="6,4"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Middleman to Mini Plants */}
            <path 
              d="M 660,500 Q 560,315 660,130" 
              fill="none" 
              stroke="#0284c7" 
              strokeWidth="2" 
              strokeDasharray="6,4"
              className="animate-[dash_20s_linear_infinite]"
            />
          </>
        )}

        {/* Cash Flow from Local Market / Mini Plants -> Middleman -> Fisherman/Farmer (Green, bidirectional/loans) */}
        {isMoneyActive && (
          <>
            {/* Market to Middleman */}
            <path 
              d="M 660,270 Q 740,385 660,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Mini Plants to Middleman */}
            <path 
              d="M 660,130 Q 760,315 660,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />

            {/* Middleman to Fisherman (Advance) */}
            <path 
              d="M 660,500 Q 400,340 180,130" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Fisherman to Middleman (Repayment) */}
            <path 
              d="M 180,130 Q 440,360 660,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
            />

            {/* Middleman to Farmer (Advance) */}
            <path 
              d="M 660,500 Q 410,385 180,270" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
              style={{ animationDirection: 'reverse' }}
            />
            {/* Farmer to Middleman (Repayment) */}
            <path 
              d="M 180,270 Q 430,405 660,500" 
              fill="none" 
              stroke="#10b981" 
              strokeWidth="2" 
              strokeDasharray="5,4"
              className="animate-[dash_22s_linear_infinite]"
            />
          </>
        )}
      </g>
    );
  };

  return (
    <div className="space-y-6" id="crab-value-chain-section">
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
        
        {/* Controls and Filters Header */}
        <div className="bg-white border-b border-slate-150 p-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[9px] font-mono font-bold text-sky-700 uppercase tracking-widest block leading-none">
              Interactive Blueprint Modeling
            </span>
            <h4 className="text-sm font-serif font-bold text-slate-800">
              Crab Supply & Value Chain Flowchart
            </h4>
            <p className="text-[11px] text-slate-500 font-sans leading-normal">
              Based on empirical field research. Blue lines show commercial crab flow, green represents money/capital financing, and red denotes ecological data.
            </p>
          </div>

          {/* Flow Filters */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10.5px] shrink-0 font-sans shadow-2xs">
            <button
              onClick={() => setFlowFilter('all')}
              className={`px-3 py-1 font-bold rounded-md transition-all cursor-pointer ${
                flowFilter === 'all' ? 'bg-sky-900 text-white shadow-3xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              All Flows
            </button>
            <button
              onClick={() => setFlowFilter('crabs')}
              className={`px-3 py-1 font-bold rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                flowFilter === 'crabs' ? 'bg-sky-700 text-white shadow-3xs' : 'text-slate-500 hover:text-sky-600'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span> Crabs
            </button>
            <button
              onClick={() => setFlowFilter('money')}
              className={`px-3 py-1 font-bold rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                flowFilter === 'money' ? 'bg-emerald-700 text-white shadow-3xs' : 'text-slate-500 hover:text-emerald-600'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Money
            </button>
            <button
              onClick={() => setFlowFilter('data')}
              className={`px-3 py-1 font-bold rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                flowFilter === 'data' ? 'bg-rose-700 text-white shadow-3xs' : 'text-slate-500 hover:text-rose-600'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Data
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 min-h-[580px]">
          
          {/* Schematic SVG canvas */}
          <div className="xl:col-span-8 p-6 bg-slate-900/[0.02] flex items-center justify-center border-r border-slate-150 overflow-hidden relative select-none">
            
            {/* Legend card */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs border border-slate-200 p-2.5 rounded-xl shadow-2xs text-[9px] font-mono text-slate-500 flex flex-col gap-1.5 max-w-[200px]">
              <span className="font-extrabold uppercase tracking-widest text-slate-700 block leading-none border-b border-slate-100 pb-1 mb-0.5">
                Diagram Legend
              </span>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0.5 bg-sky-500 inline-block shrink-0"></span>
                <span className="font-semibold text-slate-750">Crabs (Material Flow)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0.5 bg-emerald-500 inline-block shrink-0"></span>
                <span className="font-semibold text-slate-750">Money (Financial Flow)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-0.5 bg-rose-500 inline-block shrink-0"></span>
                <span className="font-semibold text-slate-750">Data (Ecological Logs)</span>
              </div>
              <div className="text-[8px] border-t border-slate-100 pt-1 mt-0.5 text-slate-400">
                Click any node bubble to inspect its operations & roles.
              </div>
            </div>

            {/* Main Interactive Diagram */}
            <div className="w-full h-auto max-w-[850px] overflow-x-auto scrollbar-thin">
              <svg 
                viewBox="50 10 910 560" 
                className="w-full h-auto min-w-[780px]"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* SVG Connections rendered behind nodes */}
                {renderConnections()}

                {/* Draw Node components */}
                {valueChainNodes.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  
                  // Color styling based on node type
                  let bgClass = "fill-white stroke-slate-350";
                  let textClass = "fill-slate-800";
                  let actTextClass = "fill-slate-500";
                  
                  if (isSelected) {
                    bgClass = "fill-sky-950 stroke-sky-900";
                    textClass = "fill-white";
                    actTextClass = "fill-sky-200";
                  } else {
                    switch (node.type) {
                      case 'harvest':
                        bgClass = "fill-sky-50/90 stroke-sky-200 hover:fill-sky-100/90";
                        break;
                      case 'coop':
                        bgClass = "fill-indigo-50/90 stroke-indigo-200 hover:fill-indigo-100/90";
                        break;
                      case 'processing':
                        bgClass = "fill-emerald-50/90 stroke-emerald-200 hover:fill-emerald-100/90";
                        break;
                      case 'market':
                        bgClass = "fill-amber-50/90 stroke-amber-200 hover:fill-amber-100/90";
                        break;
                      case 'governance':
                        bgClass = "fill-rose-50/90 stroke-rose-200 hover:fill-rose-100/90";
                        break;
                      default:
                        bgClass = "fill-slate-50/95 stroke-slate-250 hover:fill-slate-100";
                    }
                  }

                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer transition-all duration-200"
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      {/* Interactive focus aura */}
                      {isSelected && (
                        <rect 
                          x={node.x - 70} 
                          y={node.y - 25} 
                          width="140" 
                          height="50" 
                          rx="10" 
                          className="fill-none stroke-sky-500/25" 
                          strokeWidth="6"
                        />
                      )}

                      {/* Main Node Box */}
                      <rect 
                        x={node.x - 65} 
                        y={node.y - 21} 
                        width="130" 
                        height="42" 
                        rx="8" 
                        className={`transition-all duration-200 ${bgClass}`}
                        strokeWidth={isSelected ? 2 : 1.2}
                      />

                      {/* Node Primary Title Label */}
                      <text
                        x={node.x}
                        y={node.y - 5}
                        textAnchor="middle"
                        className={`text-[9.5px] font-sans font-extrabold ${textClass} pointer-events-none select-none`}
                      >
                        {node.label}
                      </text>

                      {/* Node Secondary Activity Label */}
                      <text
                        x={node.x}
                        y={node.y + 11}
                        textAnchor="middle"
                        className={`text-[8.5px] font-mono font-medium ${actTextClass} pointer-events-none select-none`}
                      >
                        {node.activity}
                      </text>

                      {/* Node Specialty Indicator Dots */}
                      {node.note && (
                        <circle 
                          cx={node.x + 58} 
                          cy={node.y - 14} 
                          r="4" 
                          className="fill-amber-500 stroke-white" 
                          strokeWidth="1"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Node Inspector Side Panel */}
          <div className="xl:col-span-4 bg-white p-5 flex flex-col justify-between border-t xl:border-t-0 border-slate-150">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-4"
                >
                  {/* Entity Card Header */}
                  <div className="space-y-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[8.5px] font-mono font-extrabold uppercase px-2 py-0.5 rounded border ${
                        selectedNode.type === 'harvest' ? 'bg-sky-50 text-sky-700 border-sky-200' :
                        selectedNode.type === 'coop' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                        selectedNode.type === 'processing' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        selectedNode.type === 'market' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        selectedNode.type === 'governance' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                        'bg-slate-50 text-slate-700 border-slate-200'
                      }`}>
                        {selectedNode.type} NODE
                      </span>
                      {selectedNode.note && (
                        <span className="flex items-center gap-1 text-[8.5px] font-mono font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                          <Award className="h-2.5 w-2.5" /> SPECIAL CONTRACTS
                        </span>
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <h5 className="font-serif font-black text-slate-800 text-sm leading-tight">
                        {selectedNode.label}
                      </h5>
                      <span className="text-[10px] text-sky-700 font-mono font-bold uppercase tracking-wider block">
                        Activity: {selectedNode.activity}
                      </span>
                    </div>
                  </div>

                  {/* Node Description Text */}
                  <p className="text-[11.5px] text-slate-600 leading-relaxed font-sans">
                    {selectedNode.description}
                  </p>

                  {/* Flow Details Breakdown */}
                  <div className="space-y-2.5 pt-1.5">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 space-y-1.5">
                      <span className="text-[9px] font-mono font-extrabold text-slate-400 block uppercase tracking-wider leading-none">
                        Material & Operational Inputs
                      </span>
                      <p className="text-[11px] text-slate-700 font-sans leading-relaxed">
                        {selectedNode.inputs}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 space-y-1.5">
                      <span className="text-[9px] font-mono font-extrabold text-slate-400 block uppercase tracking-wider leading-none">
                        Material Outputs / Services Delivered
                      </span>
                      <p className="text-[11px] text-slate-700 font-sans leading-relaxed">
                        {selectedNode.outputs}
                      </p>
                    </div>

                    <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-150 space-y-1.5">
                      <span className="text-[9px] font-mono font-extrabold text-emerald-850 block uppercase tracking-wider leading-none flex items-center gap-1">
                        <DollarSign className="h-3 w-3" /> Financial Flow & Capitalization
                      </span>
                      <p className="text-[11px] text-slate-750 font-sans leading-relaxed">
                        {selectedNode.finance}
                      </p>
                    </div>
                  </div>

                  {selectedNode.note && (
                    <div className="text-[10px] text-slate-500 italic bg-amber-50/40 p-2.5 border border-amber-150 rounded-xl leading-relaxed font-sans flex gap-1.5">
                      <Info className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span><strong>Key Note:</strong> {selectedNode.note}</span>
                    </div>
                  )}

                </motion.div>
              ) : (
                <div className="text-center py-10 space-y-1.5">
                  <HelpCircle className="h-6 w-6 text-slate-350 mx-auto" />
                  <p className="text-xs text-slate-650 font-bold">Node Not Selected</p>
                  <p className="text-[10px] text-slate-400 max-w-[180px] mx-auto">
                    Select any of the circles on the map to inspect operational relationships.
                  </p>
                </div>
              )}
            </AnimatePresence>

            {/* Context Summary Tag at Bottom of panel */}
            <div className="border-t border-slate-100 pt-3 mt-4 flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
              <Activity className="h-3 w-3 text-sky-600 animate-pulse shrink-0" />
              <span>Click other flows above to filter map layers dynamically.</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
