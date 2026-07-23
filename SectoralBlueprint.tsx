import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Ship, 
  Waves, 
  TreePine, 
  Heart, 
  Globe, 
  Layers, 
  Sparkles, 
  TrendingUp, 
  Coins, 
  MapPin,
  ChevronRight,
  ClipboardCheck,
  Building2,
  DollarSign,
  Info
} from 'lucide-react';
import { SectorDetails } from '../types';
import MudCrabMap from './MudCrabMap';
import CrabValueChainVisual from './CrabValueChainVisual';
import ShrimpValueChainVisual from './ShrimpValueChainVisual';
import ShrimpAquacultureMap from './ShrimpAquacultureMap';
import SeaweedAquacultureMap from './SeaweedAquacultureMap';
import EcotourismVisual from './EcotourismVisual';
import EcotourismValueChainVisual from './EcotourismValueChainVisual';

const getSectorIcon = (id: string, isSelected: boolean) => {
  const baseClass = `h-4 w-4 ${isSelected ? 'text-white' : 'text-slate-500'}`;
  switch (id) {
    case 'seaweed':
    case 'shrimp':
      return <Waves className={baseClass} />;
    case 'crab':
      return <TreePine className={baseClass} />;
    case 'ecotourism':
      return <Compass className={baseClass} />;
    default:
      return <Globe className={baseClass} />;
  }
};

const fisheriesValueChain = [
  {
    title: "1. Sourcing & Pre-Departure",
    short: "Pre-Departure",
    general: "Sourcing physical inputs including vessel maintenance, purchasing ice blocks, net preparation, and procurement of marine fuel.",
    smallScale: {
      title: "Boat Registration (Pas Kecil & KUSUKA)",
      desc: "For small-scale operators (< 10 GT), this stage involves securing a legal 'Pas Kecil' vessel registration from the Ministry of Transportation and applying for a KUSUKA identity card. This registration is a prerequisite to qualify for subsidized marine fuel (BBM Bersubsidi) and formal cooperative micro-credits."
    }
  },
  {
    title: "2. Harvesting & Catch",
    short: "Marine Harvest",
    general: "Active marine capture operations using selective gillnets, handlines, or traps, followed by immediate sorting of catch on deck by size and grade, and storage in iceboxes.",
    smallScale: {
      title: "Catch Reporting & Conservation",
      desc: "Traditional fishers log catches through port observers or mobile e-Logbook applications. Reporting catch volume and fishing grounds (WPPNRI) is crucial for sustainable stock assessments and maintaining marine protected area (MPA) boundaries."
    }
  },
  {
    title: "3. Landing & Auction",
    short: "Port Landing",
    general: "Arrival at local fish landing sites (TPI) or coastal beaches. Quick unloading of catch and manual sorting to preserve freshness, followed by wholesale bidding overseen by local auction authorities.",
    smallScale: {
      title: "TPI Intermediation",
      desc: "Small-scale fishers offload catches at public fish landing sites (TPI). Here, the catch is assessed, weighed, and traded. Access to clean water and reliable cold chains at this point is a critical bottleneck."
    }
  },
  {
    title: "4. Processing & Salting",
    short: "Value Addition",
    general: "Transformation of raw catches into durable seafood items. Involves washing, scaling, salting, smoking, solar-drying, and packaging for long-distance transport.",
    smallScale: {
      title: "Household Curing & Preservation",
      desc: "Household-level value addition is frequently managed by women. Excess or lower-grade catches are salted and sun-dried on bamboo racks, turning perishable surplus into stable, merchantable commodities."
    }
  },
  {
    title: "5. Financing & Sale Cycle",
    short: "Financing & Trade",
    general: "Transport of fresh and processed seafood to urban markets, regional wholesalers, or export hubs via refrigerated or insulated trucks.",
    smallScale: {
      title: "The Debt & Return-to-Sea Cycle",
      desc: "A highly vulnerable financial stage. Upfront trip costs (fuel, ice, provisions) are often pre-financed by local middlemen (pengumpul or patron). Upon landing, fishers must sell their catch exclusively to the patron at discounted rates to clear the debt. This leaves them with razor-thin cash margins, forcing them to borrow again before returning to sea."
    }
  }
];

const governmentPolicies = [
  {
    title: "Law No. 7/2016 on Protection and Empowerment of Fishers",
    policy: "The foundational law guaranteeing health/accident insurance, fuel subsidies, safety facilities, and technology transfer for Nelayan Kecil (fishers with vessels ≤ 10 GT) and traditional fishers."
  },
  {
    title: "KUSUKA Identity Card System (Permen KP No. 39/2021)",
    policy: "A mandatory single business registration card issued by KKP to fishers, aquaculture farmers, and salt producers. Serves as a digital portal to receive government fuel subsidies, credit access, and insurance."
  },
  {
    title: "Pas Kecil Vessel Registration",
    policy: "A simplified, free-of-charge vessel ownership and registration certificate issued by the Ministry of Transportation for small-scale motorized fishing boats under 7 GT, granting legal status to sail."
  },
  {
    title: "National Blue Economy Development Framework (BAPPENAS)",
    policy: "The overarching strategic policy aligning capture fisheries with Marine Protected Areas (MPAs) and Sustainable Development Goals, aiming to protect 30% of marine waters by 2045 while sustaining livelihoods."
  }
];

const governmentTitles = [
  {
    title: "Ministry of Marine Affairs & Fisheries (KKP)",
    agency: "Kementerian Kelautan dan Perikanan: The lead federal ministry formulating maritime capture limits, gear regulations, vessel standards, and small-scale fisher empowerment guidelines."
  },
  {
    title: "Directorate General of Capture Fisheries (DJPT)",
    agency: "The core technical directorate under KKP managing vessel licenses, issuing KUSUKA profiles, coordinating regional fish ports (TPI), and tracking landings data."
  },
  {
    title: "Ministry of Transportation (Kemenhub - Perhubungan Laut)",
    agency: "Authority responsible for measuring and certifying maritime vessel safety, including issuing the 'Pas Kecil' registration certificates for boats under 10 GT."
  },
  {
    title: "Ministry of Cooperatives and SMEs (Kemenkop UKM)",
    agency: "Coordinates the formalization of fisher groups into legally recognized cooperatives, unlocking structural capital from public lending bodies (LPMUKP)."
  }
];

interface ValueChainVisualProps {
  activeStep: number;
  onChangeStep: (step: number) => void;
  isSmallScale: boolean;
}

const FisheriesValueChainVisual = ({ activeStep, onChangeStep, isSmallScale }: ValueChainVisualProps) => {
  return (
    <div className="space-y-6 bg-slate-50/50 border border-slate-200 rounded-2xl p-5">
      {/* Horizontal Steps Track (Desktop) */}
      <div className="hidden md:flex items-center justify-between relative px-4 py-2">
        {/* Connection Line */}
        <div className="absolute top-[37px] left-[5%] right-[5%] h-0.5 bg-slate-200 -z-10" />
        <div 
          className="absolute top-[37px] left-[5%] h-0.5 bg-sky-600 transition-all duration-300 -z-10" 
          style={{ width: `${activeStep * 22.5}%` }}
        />
        
        {fisheriesValueChain.map((step, idx) => {
          const isCompleted = idx < activeStep;
          const isActive = idx === activeStep;
          return (
            <button
              key={idx}
              onClick={() => onChangeStep(idx)}
              className="flex flex-col items-center group focus:outline-none cursor-pointer"
              style={{ width: '18%' }}
            >
              <div className={`w-9.5 h-9.5 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                isActive 
                  ? 'bg-sky-900 border-sky-950 text-white shadow-md scale-110' 
                  : isCompleted
                  ? 'bg-sky-600 border-sky-700 text-white'
                  : 'bg-white border-slate-300 text-slate-400 group-hover:border-slate-400 group-hover:text-slate-600'
              }`}>
                <span className="text-xs font-mono font-bold">{idx + 1}</span>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider text-center mt-2 group-hover:text-slate-800 transition-colors ${
                isActive ? 'text-sky-800 font-extrabold' : 'text-slate-500'
              }`}>
                {step.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Vertical Steps (Mobile) */}
      <div className="md:hidden grid grid-cols-5 gap-1 bg-white border border-slate-150 p-1.5 rounded-xl">
        {fisheriesValueChain.map((step, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={idx}
              onClick={() => onChangeStep(idx)}
              className={`py-2 text-center rounded-lg transition-all cursor-pointer ${
                isActive 
                  ? 'bg-sky-850 text-white font-bold text-xs' 
                  : 'text-slate-500 hover:text-slate-800 text-[11px]'
              }`}
            >
              Step {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Detail Block */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-3xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="space-y-0.5">
            <span className="text-[9px] font-mono font-bold uppercase text-sky-600 tracking-wider">
              Value Chain Operations • Step {activeStep + 1} of 5
            </span>
            <h4 className="text-sm font-serif font-bold text-slate-800">
              {fisheriesValueChain[activeStep].title}
            </h4>
          </div>
          <span className="text-[9.5px] font-bold text-slate-400 font-mono tracking-wider">
            Fisheries Sub-Sectors
          </span>
        </div>

        {/* 2-Column Detail split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
          {/* General Fishery Operations (Left) */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
              General Operations (All Sub-Sectors)
            </span>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              {fisheriesValueChain[activeStep].general}
            </p>
          </div>

          {/* Small-Scale Deep Dive (Right) */}
          <div className={`lg:col-span-6 p-4 rounded-xl border ${
            isSmallScale 
              ? 'bg-sky-50/50 border-sky-200 shadow-3xs' 
              : 'bg-slate-50/50 border-slate-200 italic text-slate-450'
          } space-y-1.5`}>
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                isSmallScale ? 'text-sky-800' : 'text-slate-500'
              }`}>
                Small-Scale Fisher Focus
              </span>
              {isSmallScale && (
                <span className="text-[8px] font-mono font-extrabold uppercase bg-sky-100 border border-sky-200 px-1.5 py-0.5 rounded text-sky-850">
                  Interactive Deep Dive
                </span>
              )}
            </div>
            {isSmallScale ? (
              <div className="space-y-1 pt-0.5">
                <strong className="text-xs text-sky-950 font-serif block">
                  {fisheriesValueChain[activeStep].smallScale.title}
                </strong>
                <p className="text-[11.5px] text-slate-750 leading-relaxed">
                  {fisheriesValueChain[activeStep].smallScale.desc}
                </p>
              </div>
            ) : (
              <p className="text-[11px] leading-relaxed pt-1 text-slate-500">
                Select the <strong>Small-Scale Fisheries</strong> sub-sector to explore deep-dive operations including boat registration, catch reporting, and the financing return-to-sea cycle.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function SectoralBlueprint() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'aquaculture' | 'fisheries' | 'ecotourism'>('all');
  const [selectedSectorId, setSelectedSectorId] = useState<string>('seaweed');
  const [selectedChainStep, setSelectedChainStep] = useState<number>(0);

  const sectors: SectorDetails[] = [
    {
      id: 'shrimp',
      blueEconomySector: 'aquaculture',
      name: 'Shrimp Aquaculture',
      description: 'The Indonesian shrimp aquaculture industry is the country’s most valuable aquaculture sector and has been designated by the government as one of five key commodities for strategic development. In 2024, shrimp contributed USD 1.7 billion to export earnings, making it a primary driver of Indonesia’s seafood trade to markets such as the United States and Japan. In Indonesia, shrimp farms are commonly classified into three main types: traditional, semi-intensive, and intensive. On intensive farms, farmers use pellets and advanced tools like aerators to achieve high yields; semi-intensive ponds use fertilizer to increase natural production; and the traditional pond system allows the shrimps to grow without any treatment. While production is highly lucrative, the industry faces significant sustainability challenges, as land clearing for shrimp ponds has historically accounted for nearly half of all mangrove loss in regions like Kalimantan and Sulawesi. To address this, the government is implementing “aquaculture villages” and area-based modeling to shift from a high-volume, low-value model toward one that prioritizes environmental integrity and increased value-added processing.',
      roleOfWomen: '',
      womenLedPercentage: 58,
      financingNeeds: '',
      currentAccess: '',
      arisanVsFormal: '',
      structuralBarriers: {
        legal: '',
        social: '',
        logistical: '',
        institutionalMacro: '',
        digitalFinancialInfrastructure: ''
      },
      adaptationPathways: [],
      growthPotential: '',
      definition: 'The Indonesian shrimp aquaculture industry is the country’s most valuable aquaculture sector and has been designated by the government as one of five key commodities for strategic development. In 2024, shrimp contributed USD 1.7 billion to export earnings, making it a primary driver of Indonesia’s seafood trade to markets such as the United States and Japan. In Indonesia, shrimp farms are commonly classified into three main types: traditional, semi-intensive, and intensive. On intensive farms, farmers use pellets and advanced tools like aerators to achieve high yields; semi-intensive ponds use fertilizer to increase natural production; and the traditional pond system allows the shrimps to grow without any treatment. While production is highly lucrative, the industry faces significant sustainability challenges, as land clearing for shrimp ponds has historically accounted for nearly half of all mangrove loss in regions like Kalimantan and Sulawesi. To address this, the government is implementing “aquaculture villages” and area-based modeling to shift from a high-volume, low-value model toward one that prioritizes environmental integrity and increased value-added processing.',
      locations: 'South Sulawesi, East Java, West Java, Central Java, North Sumatra, Lampung, NTB, Aceh',
      valueChain: '',
      womenLaborEngagement: 'Women play a substantial yet underrecognized role in Indonesia’s shrimp aquaculture sector. Although women make up 42 percent of aquaculture workers, their roles and agency remain largely invisible in policy narratives, even in high-value segments like shrimp farming. In practice, women frequently sustain household resilience by absorbing labor and filling income gaps during seasonal and climate-driven production losses, yet they are excluded from formal decision-making, reflecting persistent barriers to their meaningful participation in the sector. Grassroots initiatives demonstrate that women can move from the margins to leadership. In North Lombok, for example, Mrs. Saraiyah founded and leads Kelompok Putri Mandiri, an all-women farming community that has grown to 40 members, manages 44 circular ponds, and has completed 11 production cycles, with the firm conviction that shrimp farming can empower women in her village.',
      registeredVsUnregisteredMSMEs: '',
      estimatedAnnualMarketValue: '',
      commonUpgradesNeeds: '',
      howUpgradesAfforded: '',
      climateRisksNew: {
        types: '',
        currentCapacity: ''
      },
      monetizableImpactMetrics: ''
    },
    {
      id: 'crab',
      blueEconomySector: 'aquaculture_and_fisheries',
      name: 'Crab Catch & Cultivation',
      description: 'The crab industry in Indonesia focuses on blue swimming crab and mud crab cultivation, a high-priority blue economy sector that involves catching and farming crabs in coastal ecosystems.',
      roleOfWomen: '',
      womenLedPercentage: 62,
      financingNeeds: '',
      currentAccess: '',
      arisanVsFormal: '',
      structuralBarriers: {
        legal: '',
        social: '',
        logistical: '',
        institutionalMacro: '',
        digitalFinancialInfrastructure: ''
      },
      adaptationPathways: [],
      growthPotential: '',
      definition: 'The crab industry in Indonesia focuses on blue swimming crab and mud crab cultivation, a high-priority blue economy sector that involves catching and farming crabs in coastal ecosystems. It is designated as one of five key aquaculture commodities targeted by the government for specialized "aquaculture villages" that integrate local communities into high-value supply chains. Crabs are a major seafood export for Indonesia, reaching markets in the U.S., China, and Japan, and they offer coastal MSMEs higher marginal value than other large-scale aquaculture products.',
      locations: '',
      valueChain: '',
      womenLaborEngagement: "Women are deeply embedded in pre- and post-harvest work, repairing nets, preparing food, and handling logistics before trips, then handling, catch inspection, sorting, processing, and selling the catch. Beyond harvesting, women sustain the economic chain of fisheries by financing the fleet, recording catches and bookkeeping, and marketing products like crackers and cookies. In some areas, they also extend their involvement to mangrove shellfish gathering and conservation efforts. Women dominate processing and increasingly lead the catch inspection, sorting, and data recording that underpin sustainable fishery management.",
      registeredVsUnregisteredMSMEs: '',
      estimatedAnnualMarketValue: "Based on KKP 2024 Export data, the country's combined crab export was USD 341.3 million, of which 98% was exported out of Java.",
      commonUpgradesNeeds: '',
      howUpgradesAfforded: '',
      climateRisksNew: {
        types: '',
        currentCapacity: ''
      },
      monetizableImpactMetrics: ''
    },
    {
      id: 'seaweed',
      blueEconomySector: 'aquaculture',
      name: 'Seaweed Farming',
      description: '',
      roleOfWomen: '',
      womenLedPercentage: 78,
      financingNeeds: '',
      currentAccess: '',
      arisanVsFormal: '',
      structuralBarriers: {
        legal: '',
        social: '',
        logistical: '',
        institutionalMacro: '',
        digitalFinancialInfrastructure: ''
      },
      adaptationPathways: [],
      growthPotential: '',
      definition: '',
      locations: '',
      valueChain: '',
      womenLaborEngagement: '',
      registeredVsUnregisteredMSMEs: '',
      estimatedAnnualMarketValue: '',
      commonUpgradesNeeds: '',
      howUpgradesAfforded: '',
      climateRisksNew: {
        types: '',
        currentCapacity: ''
      },
      monetizableImpactMetrics: ''
    },
    {
      id: 'fisheries',
      blueEconomySector: 'fisheries',
      name: 'Small-Scale Fisheries',
      description: '',
      roleOfWomen: '',
      womenLedPercentage: 48,
      financingNeeds: '',
      currentAccess: '',
      arisanVsFormal: '',
      structuralBarriers: {
        legal: '',
        social: '',
        logistical: '',
        institutionalMacro: '',
        digitalFinancialInfrastructure: ''
      },
      adaptationPathways: [],
      growthPotential: '',
      definition: '',
      locations: '',
      valueChain: '',
      womenLaborEngagement: '',
      registeredVsUnregisteredMSMEs: '',
      estimatedAnnualMarketValue: '',
      commonUpgradesNeeds: '',
      howUpgradesAfforded: '',
      climateRisksNew: {
        types: '',
        currentCapacity: ''
      },
      monetizableImpactMetrics: ''
    },
    {
      id: 'ecotourism',
      blueEconomySector: 'ecotourism',
      name: 'Eco-Tourism',
      description: `All travel is inherently extractive at its core. A visitor arrives, consumes resources—water, energy, food, space—produces waste and emissions, occupies natural sites like beaches, reefs, or trails, and then departs. In the typical model, the financial gains leave with the visitor, captured by airlines, global booking platforms, and foreign-owned resorts, while the ecological costs remain, accumulating over time. Ecotourism seeks to reverse this pattern: structuring travel so that the revenue generated from a destination’s natural assets is substantial enough and kept locally to fund their preservation. Ecotourism addresses the ecological and economic downsides of tourism by utilizing a natural area, demonstrating sustainable practices, and actively contributing to conservation, funding the very resources it depends on, not just causing less harm. While conventional nature tourism runs on a depleting asset: every year of unmanaged visitation degrades the reef, beach, or forest that generates the revenue, Ecotourism is structured in a way in which the maintenance of that asset is priced into the business model, which makes the underlying resource renewable rather than drawn down, and the revenue stream durable across decades rather than declining with the ecosystem.\n\nIn coastal Indonesia, the stakes are especially high. The country lies at the heart of the Coral Triangle, with reefs providing coastal protection across over 18,000 islands, yet more than 85% of these reefs are threatened. Meanwhile, the protected area network has expanded rapidly—by 2025, Indonesia had established 76 MPAs covering about 13.5 million hectares, aiming for 32.5 million hectares by 2030. However, public funds often cover only a small part of operational costs, relying heavily on inconsistent philanthropic and development aid. This funding gap underscores why ecotourism is crucial.`,
      roleOfWomen: 'Women play a major role in coastal eco-tourism, dominating the service, homestay management, and local guiding subsectors. In Bali and East Nusa Tenggara, women-led cooperatives manage community-based conservation and eco-lodges, directly converting environmental health into stable household income.',
      womenLedPercentage: 75,
      financingNeeds: 'Access to capital is vital for ecolodge construction, coral reef propagation equipment, safety gear, and digital marketing setups.',
      currentAccess: 'Primary reliance on community micro-credit groups, conservation grants, and local village funds (Dana Desa).',
      arisanVsFormal: 'While informal family savings pools (Arisan) cover short-term operations, formal capital is required for sustainable infrastructure development.',
      structuralBarriers: {
        legal: 'Lack of formal land-use permits for coastal community groups operating in state-managed marine zones.',
        social: 'Exclusion of women from primary marine tourism zoning discussions.',
        logistical: 'High transport and energy costs in remote island groups like Raja Ampat.',
        institutionalMacro: 'Inconsistent regional development guidelines between Ministry of Tourism and KKP.',
        digitalFinancialInfrastructure: 'Limited cellular and digital payment infrastructure in conservation outer rings.'
      },
      adaptationPathways: [],
      growthPotential: 'High growth potential as international travelers shift preferences toward nature-positive and community-first coastal itineraries.',
      definition: `All travel is inherently extractive at its core. A visitor arrives, consumes resources—water, energy, food, space—produces waste and emissions, occupies natural sites like beaches, reefs, or trails, and then departs. In the typical model, the financial gains leave with the visitor, captured by airlines, global booking platforms, and foreign-owned resorts, while the ecological costs remain, accumulating over time. Ecotourism seeks to reverse this pattern: structuring travel so that the revenue generated from a destination’s natural assets is substantial enough and kept locally to fund their preservation. Ecotourism addresses the ecological and economic downsides of tourism by utilizing a natural area, demonstrating sustainable practices, and actively contributing to conservation, funding the very resources it depends on, not just causing less harm. While conventional nature tourism runs on a depleting asset: every year of unmanaged visitation degrades the reef, beach, or forest that generates the revenue, Ecotourism is structured in a way in which the maintenance of that asset is priced into the business model, which makes the underlying resource renewable rather than drawn down, and the revenue stream durable across decades rather than declining with the ecosystem.\n\nIn coastal Indonesia, the stakes are especially high. The country lies at the heart of the Coral Triangle, with reefs providing coastal protection across over 18,000 islands, yet more than 85% of these reefs are threatened. Meanwhile, the protected area network has expanded rapidly—by 2025, Indonesia had established 76 MPAs covering about 13.5 million hectares, aiming for 32.5 million hectares by 2030. However, public funds often cover only a small part of operational costs, relying heavily on inconsistent philanthropic and development aid. This funding gap underscores why ecotourism is crucial.`,
      locations: 'Bali, West Nusa Tenggara (NTB), East Nusa Tenggara (NTT), Raja Ampat (Southwest Papua), Southeast Sulawesi, Bunaken (North Sulawesi), Bangka Belitung, Riau Islands',
      valueChain: 'Conservation Site Designation & Spatial Zoning → Local Infrastructure & Eco-lodging Setup → Sustainable Guiding & Visitor Management → Community Benefit Sharing & MPA Funding Reinvestment',
      womenLaborEngagement: 'Women play a major role in coastal eco-tourism, dominating the service, homestay management, and local guiding subsectors. In Bali and East Nusa Tenggara, women-led cooperatives manage community-based conservation and eco-lodges, directly converting environmental health into stable household income.',
      registeredVsUnregisteredMSMEs: 'Estimated 82% of community-based eco-tourism operators run as unregistered local cooperatives or informal home businesses.',
      estimatedAnnualMarketValue: 'Valued at over USD 420M nationally, with high multipliers for local food, crafts, and transport sectors.',
      commonUpgradesNeeds: 'Eco-lodge thermal insulation, solar-powered water purifiers, fiberglass boat hulls, and marine safety certifications.',
      howUpgradesAfforded: 'Largely through green-bond micro-financing, donor funding, and impact investment pipelines.',
      climateRisksNew: {
        types: 'Coral bleaching events reducing dive tourism value, rising sea levels threatening coastal homestays.',
        currentCapacity: 'Adoption of artificial coral reef nurseries and village-level coastal dyke defenses.'
      },
      monetizableImpactMetrics: 'Mangrove area under community protection (hectares), local household income index increase.'
    }
  ];

  const handleCategoryChange = (category: 'all' | 'aquaculture' | 'fisheries' | 'ecotourism') => {
    setSelectedCategory(category);
    const filtered = category === 'all' 
      ? sectors 
      : sectors.filter(s => s.blueEconomySector === category || (s.blueEconomySector === 'aquaculture_and_fisheries' && (category === 'aquaculture' || category === 'fisheries')));
    if (filtered.length > 0 && !filtered.some(s => s.id === selectedSectorId)) {
      setSelectedSectorId(filtered[0].id);
    }
  };

  const filteredSectors = selectedCategory === 'all' 
    ? sectors 
    : sectors.filter(s => s.blueEconomySector === selectedCategory || (s.blueEconomySector === 'aquaculture_and_fisheries' && (selectedCategory === 'aquaculture' || selectedCategory === 'fisheries')));
    
  const currentSector = sectors.find(s => s.id === selectedSectorId) || filteredSectors[0] || sectors[0];

  // Helper to split and render value chains with custom layout steps
  const renderValueChainSteps = (chainString: string) => {
    if (!chainString) {
      return (
        <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-150 text-slate-400 italic text-xs">
          To be filled in later with writings and data...
        </div>
      );
    }
    const steps = chainString.split('→').map(s => s.trim());
    if (steps.length <= 1) {
      return <p className="text-xs text-slate-700 font-mono leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-150">{chainString}</p>;
    }
    return (
      <div className="space-y-3">
        <div className="relative border-l-2 border-sky-100 pl-5 ml-2.5 space-y-4 pt-1">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Dot Indicator */}
              <div className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full bg-sky-600 border-2 border-white shadow-xs flex items-center justify-center font-mono text-[8px] text-white">
                {idx + 1}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-sky-600 tracking-wider font-mono block leading-none mb-1">Step {idx + 1}</span>
                <p className="text-xs text-slate-750 font-medium leading-relaxed font-sans">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-1">
      {/* Overview Block */}
      <div className="space-y-3 border-b border-slate-100 pb-5">
        <span className="text-[10px] font-bold uppercase text-sky-600 tracking-[0.2em] block">Archipelagic Value Chains</span>
        <h1 className="text-3xl md:text-4xl font-light text-slate-800 leading-tight">
          The Sectoral <span className="font-serif italic text-sky-700">Blueprint</span>
        </h1>
        <p className="text-slate-500 text-xs leading-relaxed max-w-2xl">
          An interactive, sector-by-sector structural view of Indonesia's blue economy. Select an industry classification and sub-sector to display its comprehensive definition, market metrics, value chain, and gender-lens workforce profile.
        </p>
      </div>

      {/* Main Overhauled Card */}
      <div id="sectoral-blueprint-card" className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Industry Definition Header */}
        <div className="bg-slate-50/70 border-b border-slate-200 px-6 py-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase text-sky-600 tracking-[0.15em] block">Structural Classifications</span>
            <h2 className="text-lg font-serif font-bold text-slate-800 flex items-center gap-2">
              <Globe className="h-4.5 w-4.5 text-sky-600 shrink-0" />
              Industry Definition
            </h2>
          </div>

          {/* Category Selector inside Section Header */}
          <div className="flex flex-wrap gap-1.5 bg-white border border-slate-200 p-1 rounded-xl shadow-2xs self-start sm:self-auto">
            {[
              { id: 'all', label: 'All Sectors' },
              { id: 'aquaculture', label: 'Aquaculture' },
              { id: 'fisheries', label: 'Fisheries' },
              { id: 'ecotourism', label: 'Ecotourism' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id as any)}
                className={`text-[9.5px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-sky-800 text-white font-extrabold shadow-sm'
                    : 'bg-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-sector Selector/Filter Bar at the Top */}
        <div className="bg-slate-50/45 border-b border-slate-150 p-5 space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-[0.12em] block">
              Explore Sub-Sectors ({filteredSectors.length})
            </span>
            <span className="text-[10.5px] text-slate-500 font-mono">
              Click a sector below to display full market & workforce metrics
            </span>
          </div>
          
          {/* Horizontal scroll container with hidden scrollbars for pristine UX */}
          <div className="flex overflow-x-auto pb-1 gap-2.5 scrollbar-none snap-x snap-mandatory">
            {/* Individual Sub-Sectors buttons */}
            {filteredSectors.map((sector) => {
              const isSelected = selectedSectorId === sector.id;
              return (
                <button
                  key={sector.id}
                  id={`sector-btn-${sector.id}`}
                  onClick={() => {
                    setSelectedSectorId(sector.id);
                  }}
                  className={`flex-none snap-start p-3.5 rounded-xl border text-left transition-all duration-200 flex items-center justify-between cursor-pointer gap-4 ${
                    isSelected
                      ? 'bg-sky-900 text-white border-sky-950 shadow-sm font-semibold'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 hover:text-slate-900 shadow-3xs'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg shrink-0 ${
                      isSelected ? 'bg-sky-800/80 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {getSectorIcon(sector.id, isSelected)}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[13px] font-serif block leading-tight font-bold truncate">{sector.name}</span>
                      {(sector.id === 'fisheries') && (
                        <p className={`text-[10px] font-mono block mt-0.5 leading-none ${
                          isSelected ? 'text-sky-300' : 'text-slate-450'
                        }`}>
                          Work-In-Progress
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronRight className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isSelected ? 'text-sky-200 translate-x-0.5' : 'text-slate-300'
                  }`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Width Detailed Information Area */}
        <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
                <motion.div
                  key={currentSector.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                {/* Heading Block */}
                <div className="border-b border-slate-100 pb-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-sky-850 bg-sky-50 border border-sky-150 px-2 py-0.5 rounded inline-block leading-none">
                      {currentSector.blueEconomySector}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif text-slate-800 font-bold leading-tight pt-1">
                    {currentSector.name}
                  </h3>
                </div>                 {/* Data Point 1: Definition of sub-sectors within the industry */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
                    Sub-Sector Definition
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4.5 rounded-2xl border border-slate-150 font-medium whitespace-pre-line">
                    {currentSector.definition || <span className="text-slate-400 italic font-sans font-normal">To be filled in later with writings and data...</span>}
                  </p>
                </div>

                {/* Data Point 4: Value Chain Map */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
                      Value Chain Operations
                    </span>
                    <span className="text-[9.5px] font-bold text-sky-600 font-mono tracking-wider flex items-center gap-1">
                      <ClipboardCheck className="h-3.5 w-3.5" /> Operations Flow
                    </span>
                  </div>
                  {currentSector.id === 'crab' ? (
                    <CrabValueChainVisual />
                  ) : currentSector.id === 'shrimp' ? (
                    <ShrimpValueChainVisual />
                  ) : currentSector.id === 'ecotourism' ? (
                    <EcotourismValueChainVisual />
                  ) : currentSector.blueEconomySector === 'fisheries' ? (
                    <FisheriesValueChainVisual 
                      activeStep={selectedChainStep} 
                      onChangeStep={setSelectedChainStep} 
                      isSmallScale={currentSector.id === 'fisheries'} 
                    />
                  ) : (
                    renderValueChainSteps(currentSector.valueChain)
                  )}
                </div>

                {/* Sector-Specific Data Displays */}
                {currentSector.id === 'crab' && (
                  <div className="space-y-6">
                    {/* Crab Totals & Valuation Map */}
                    <MudCrabMap />

                    {/* National Export (KKP 2024) & Estimated Domestic Value Grid */}
                    <div className="space-y-4">
                      {/* Top part: National Export Potential & Realized vs. Potential Gap side-by-side */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Box 1: National Export */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              National Export (KKP 2024)
                            </span>
                            <div className="bg-emerald-50/40 border border-emerald-150 rounded-xl p-3 space-y-2">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[17px] font-serif font-black text-emerald-950 leading-none">
                                  USD 341.3M
                                </span>
                                <span className="text-[9px] text-emerald-700 font-mono font-medium">Export Value</span>
                              </div>
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                Based on KKP 2024 Export data, the country's combined crab export was <strong className="text-emerald-950 font-black">USD 341.3 million</strong>, of which <strong className="text-emerald-950 font-bold">98%</strong> was exported out of Java.
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">98% Out of Java Ports</span>
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">KKP 2024 Data</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                            <span>Export Metrics</span>
                          </div>
                        </div>

                        {/* Box 2: Estimated Domestic Value */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Estimated Domestic Value
                            </span>
                            <div className="bg-amber-50/45 border border-amber-150 rounded-xl p-3 space-y-2">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[17px] font-serif font-black text-amber-950 leading-none">
                                  USD 129.7M
                                </span>
                                <span className="text-[9px] text-amber-700 font-mono font-medium">
                                  Domestic & Catch Variance
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                The national export of <strong className="text-amber-900 font-bold">USD 341.3M</strong> stands relative to a combined wild-catch and local aquaculture sector output valued at over <strong className="text-amber-900 font-bold">USD 471M</strong>.
                              </p>
                              <div className="text-[9.5px] font-mono text-amber-900 bg-amber-100/50 rounded-md p-2 border border-amber-200/50 flex items-center gap-1.5 leading-tight">
                                <Info className="h-3 w-3 text-amber-700 shrink-0" />
                                <span>Reflects high value of domestic trade channels</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <span>Value Gap Analysis</span>
                          </div>
                        </div>
                      </div>

                      {/* Bottom part: Bappenas Export Potential Metrics */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3.5 shadow-3xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                            Bappenas Export Potential Metrics
                          </span>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-850 uppercase tracking-wider leading-none">
                            <Layers className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                            <span>Capability Fit & Complexity</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          {/* Insight 1 */}
                          <div className="space-y-2 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <span className="font-bold text-indigo-950 font-serif block text-[11px] border-l-2 border-indigo-500 pl-2 leading-none py-0.5">
                                1. Concentrated Opportunity
                              </span>
                              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                                Jakarta (DKI) leads largely as an export consolidation and re-export hub, while East Java and North Kalimantan anchor actual production.
                              </p>
                            </div>
                            <div className="text-[9.5px] bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 text-indigo-950 font-sans leading-relaxed mt-2">
                              <strong>Insight:</strong> Focus on scaling the two forms where Indonesia already outcompetes the global market through cold-chain, live-holding, and traceability capacity.
                            </div>
                          </div>

                          {/* Insight 2 */}
                          <div className="space-y-2 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <span className="font-bold text-indigo-950 font-serif block text-[11px] border-l-2 border-indigo-500 pl-2 leading-none py-0.5">
                                2. Form-Specific Advantage
                              </span>
                              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                                Revealed comparative advantage is strongest in live/fresh/chilled (RCA 6.3) and smoked crab (RCA 78.2).
                              </p>
                            </div>
                            <div className="text-[9.5px] bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 text-indigo-950 font-sans leading-relaxed mt-2">
                              <strong>Insight:</strong> Interventions aimed at closing the gap should target production origins.
                            </div>
                          </div>

                          {/* Insight 3 */}
                          <div className="space-y-2 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <span className="font-bold text-indigo-950 font-serif block text-[11px] border-l-2 border-indigo-500 pl-2 leading-none py-0.5">
                                3. Low Complexity, High Strategic Value
                              </span>
                              <p className="text-slate-600 text-[10.5px] leading-relaxed">
                                All three product lines score low on complexity (PCI negative) and only modestly on capability fit (0.22–0.29).
                              </p>
                            </div>
                            <div className="text-[9.5px] bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 text-indigo-950 font-sans leading-relaxed mt-2">
                              <strong>Insight:</strong> Strategic value lies in coastal income, foreign exchange, and mangrove-linked blue-economy outcomes.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Two export tables next to each other */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left: Top Export Regions */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Regions
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                              2024 Trade Data
                            </span>
                          </div>
                          
                          <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-100 text-xs">
                              <thead>
                                <tr className="text-left font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  <th className="pb-2">Region</th>
                                  <th className="pb-2 text-right">USD (Value)</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 font-sans">
                                {[
                                  { region: 'East Java', value: 108313085.3 },
                                  { region: 'Central Java', value: 89893065.3 },
                                  { region: 'West Java', value: 77853693.76 },
                                  { region: 'Jakarta', value: 57379617.61 },
                                  { region: 'Banten', value: 7796074.84 }
                                ].map((item, idx) => {
                                  return (
                                    <tr key={idx} className="hover:bg-slate-50/50">
                                      <td className="py-2.5 font-semibold text-slate-700 flex items-center gap-1.5">
                                        <span className="text-[9px] font-mono text-slate-400">#{idx + 1}</span>
                                        {item.region}
                                      </td>
                                      <td className="py-2.5 text-right font-mono font-bold text-slate-900">
                                        ${item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-3 mt-3">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                          <span>Regional Production & Consolidation Origins</span>
                        </div>
                      </div>

                      {/* Right: Top Export Destinations */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Destinations (Global)
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                              International
                            </span>
                          </div>
                          
                          <div className="space-y-2.5 pt-1">
                            {[
                              { name: 'China', val: 39296316.8, color: 'bg-emerald-600' },
                              { name: 'Japan', val: 16971138.8, color: 'bg-teal-500' },
                              { name: 'Hong Kong', val: 6163869.09, color: 'bg-cyan-500' },
                              { name: 'Netherlands', val: 5346935.5, color: 'bg-sky-400' },
                              { name: 'Australia', val: 2968447.32, color: 'bg-indigo-350' }
                            ].map((market, idx) => {
                              const maxVal = 39296316.8;
                              const barPct = (market.val / maxVal) * 100;
                              return (
                                <div key={idx} className="space-y-1">
                                  <div className="flex justify-between items-center text-[10.5px]">
                                    <span className="font-sans font-bold text-slate-700 flex items-center gap-1">
                                      <span className="text-[9px] text-slate-400 font-mono">#{idx+1}</span> {market.name}
                                    </span>
                                    <span className="font-mono font-semibold text-slate-900">
                                      ${market.val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full ${market.color} rounded-full`}
                                      style={{ width: `${barPct}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-850 uppercase tracking-wider leading-none border-t border-slate-100 pt-3 mt-3">
                          <Globe className="h-3.5 w-3.5 shrink-0" />
                          <span>Export Market Profile</span>
                        </div>
                      </div>
                    </div>

                    {/* Citations & Reference Section */}
                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3.5 shadow-3xs">
                      <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                          Citations & Data Sources
                        </span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                          APA References
                        </span>
                      </div>
                      
                      <div className="space-y-3.5 text-[10.5px] text-slate-650 leading-relaxed font-sans">
                        {/* Citation 1 */}
                        <div className="pl-4 -indent-4">
                          Kementerian Kelautan dan Perikanan [Ministry of Marine Affairs and Fisheries]. (2024). <em>Statistik ekspor-impor hasil perikanan [Fisheries export–import statistics]</em> [Data set]. Portal Data KKP. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://portaldata.kkp.go.id/portals/data-statistik/exim/tbl-dinamis" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            portaldata.kkp.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 2 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Kementerian PPN/Bappenas [Ministry of National Development Planning]. (n.d.). <em>Dasbor potensi ekspor Indonesia [Indonesia export potential dashboard]</em>. BacaData. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://bacadata.bappenas.go.id/visualisasi-bacadata/detail/Dasbor%20Potensi%20Ekspor%20Indonesia/106" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            bacadata.bappenas.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 3 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Marine Stewardship Council. (2020, February). <em>Women in fishing: Indonesia</em>.{' '}
                          <a 
                            href="https://www.msc.org/what-we-are-doing/fishers-stories/women-in-fishing-indonesia" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            www.msc.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 4 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Napitupulu, L., & Tanaya, S. (2020, November 20). <em>3 reasons why women in fisheries matter for an inclusive economic recovery</em>. WRI Indonesia.{' '}
                          <a 
                            href="https://wri-indonesia.org/en/insights/3-reasons-why-women-fisheries-matter-inclusive-economic-recovery" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            wri-indonesia.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 5 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          OECD. (2021). <em>Sustainable ocean economy country diagnostics of Indonesia</em>. OECD Publishing.{' '}
                          <a 
                            href="https://www.oecd.org/en/publications/sustainable-ocean-economy-country-diagnostics-of-indonesia_9bc36234-en.html" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            oecd.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 6 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Setyaningrum, P., Gabriel, A. A., & Cholilie, I. A. (2022). Modelling of sustainable blue swimming crab supply chain in East Java using soft system methodology. <em>Industria: Jurnal Teknologi dan Manajemen Agroindustri</em>, 11(2), 151–164.{' '}
                          <a 
                            href="https://doi.org/10.21776/ub.industria.2022.011.01.6" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            doi.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 7 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          The Ravenry. (2025). <em>Challenges and opportunities in Indonesian coastal communities</em> [Industry report].
                        </div>

                        {/* Citation 8 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Waycott, B. (2025, November 10). <em>Closing the gender gap: How new initiatives are transforming traditional roles in fisheries and aquaculture</em>. Responsible Seafood Advocate.{' '}
                          <a 
                            href="https://www.globalseafood.org/advocate/closing-the-gender-gap-how-new-indigo-initiatives-are-transforming-traditional-roles-in-fisheries-and-aquaculture/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            globalseafood.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentSector.id === 'shrimp' && (
                  <div className="space-y-6">
                    {/* Shrimp map moved to top */}
                    <ShrimpAquacultureMap />

                    {/* National Export & Export Potential Grid */}
                    <div className="space-y-4">
                      {/* Top part: National Export Potential & Realized vs. Potential Gap side-by-side */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Box 1: National Export */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              National Export (Shrimp 2024)
                            </span>
                            <div className="bg-emerald-50/40 border border-emerald-150 rounded-xl p-3 space-y-2">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[17px] font-serif font-black text-emerald-950 leading-none">
                                  USD 1,680M
                                </span>
                                <span className="text-[9px] text-emerald-700 font-mono font-medium">Export Value</span>
                              </div>
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                Based on KKP 2024 Export data, the country's combined shrimp export was <strong className="text-emerald-950 font-black">USD 1,680 million</strong>, of which <strong className="text-emerald-950 font-bold">68%</strong> was exported out of Java and Banten.
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">68% Out of Java & Banten</span>
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">KKP 2024 Data</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                            <span>Export Metrics</span>
                          </div>
                        </div>

                        {/* Box 2: Export Potential */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Export Potential
                            </span>
                            <div className="bg-amber-50/45 border border-amber-150 rounded-xl p-3 space-y-2">
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                Recorded export value heavily <strong className="text-amber-900 font-bold">outweighs</strong> local shrimp production figures from KKP data, indicating high domestic trade channel value. While Bappenas Export Potential Metrics flag shrimp farming as <strong className="text-amber-900 font-bold">low complexity</strong>, the current capability fit remains <strong className="text-amber-900 font-bold">low</strong> for meeting strict export-quality standard thresholds. Notably, while Kalimantan accounts for substantial production, there is <strong className="text-amber-900 font-bold">virtually no direct exporting</strong> taking place from within that region.
                              </p>
                              <div className="text-[9.5px] font-mono text-amber-900 bg-amber-100/50 rounded-md p-2 border border-amber-200/50 flex items-center gap-1.5 leading-tight">
                                <Info className="h-3 w-3 text-amber-700 shrink-0" />
                                <span>Export quality and regional direct trade gaps exist</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <span>Export Gap Analysis</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Two export tables next to each other */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left: Top Export Regions */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Regions
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                              2024 Trade Data
                            </span>
                          </div>
                          
                          <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-100 text-xs">
                              <thead>
                                <tr className="text-left font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  <th className="pb-2">Region</th>
                                  <th className="pb-2 text-right">USD (Value)</th>
                                  <th className="pb-2 text-right">Concentration</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 font-sans">
                                {[
                                  { region: 'East Java', value: 655455340.63, concentration: '39%' },
                                  { region: 'Banten', value: 263739509.59, concentration: '16%' },
                                  { region: 'DKI Jakarta', value: 227255281.21, concentration: '14%' },
                                  { region: 'Lampung', value: 110042944.67, concentration: '7%' },
                                  { region: 'North Sumatra', value: 98923900.02, concentration: '6%' }
                                ].map((item, idx) => {
                                  return (
                                    <tr key={idx} className="hover:bg-slate-50/50">
                                      <td className="py-2.5 font-semibold text-slate-700 flex items-center gap-1.5">
                                        <span className="text-[9px] font-mono text-slate-400">#{idx + 1}</span>
                                        {item.region}
                                      </td>
                                      <td className="py-2.5 text-right font-mono font-bold text-slate-900">
                                        ${item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      </td>
                                      <td className="py-2.5 text-right font-mono font-bold text-indigo-700">
                                        {item.concentration}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Right: Top Export Destinations */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Destinations (Global)
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                              International
                            </span>
                          </div>
                          
                          <div className="space-y-2.5 pt-1">
                            {[
                              { name: 'United States', val: 1069899092.49, pct: '64%', color: 'bg-emerald-600' },
                              { name: 'Japan', val: 290641844.59, pct: '17%', color: 'bg-teal-500' },
                              { name: 'China', val: 93690280.16, pct: '6%', color: 'bg-cyan-500' },
                              { name: 'Canada', val: 25627815.04, pct: '2%', color: 'bg-sky-400' },
                              { name: 'Taiwan', val: 22334057.36, pct: '1%', color: 'bg-indigo-350' }
                            ].map((market, idx) => {
                              const maxVal = 1069899092.49;
                              const barPct = (market.val / maxVal) * 100;
                              return (
                                <div key={idx} className="space-y-1">
                                  <div className="flex justify-between items-center text-[10.5px]">
                                    <span className="font-sans font-bold text-slate-700 flex items-center gap-1.5">
                                      <span className="text-[9px] text-slate-400 font-mono">#{idx+1}</span> {market.name}
                                      <span className="text-[9px] font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded">{market.pct}</span>
                                    </span>
                                    <span className="font-mono font-semibold text-slate-900">
                                      ${market.val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full ${market.color} rounded-full`}
                                      style={{ width: `${barPct}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-850 uppercase tracking-wider leading-none border-t border-slate-100 pt-3 mt-3">
                          <Globe className="h-3.5 w-3.5 shrink-0" />
                          <span>Export Market Profile</span>
                        </div>
                      </div>
                    </div>

                    {/* Citations & Reference Section */}
                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-3xs">
                      <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                          Citations & Data Sources
                        </span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                          APA References
                        </span>
                      </div>
                      
                      <div className="space-y-3.5 text-[11px] text-slate-600">
                        {/* Citation 1 */}
                        <div className="pl-4 -indent-4 pt-1">
                          Kementerian Kelautan dan Perikanan [Ministry of Marine Affairs and Fisheries]. (2024). <em>Statistik ekspor-impor hasil perikanan [Fisheries export–import statistics]</em> [Data set]. Portal Data KKP. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://portaldata.kkp.go.id/portals/data-statistik/exim/tbl-dinamis" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            portaldata.kkp.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 2 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Kementerian PPN/Bappenas [Ministry of National Development Planning]. (n.d.). <em>Dasbor potensi ekspor Indonesia [Indonesia export potential dashboard]</em>. BacaData. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://bacadata.bappenas.go.id/visualisasi-bacadata/detail/Dasbor%20Potensi%20Ekspor%20Indonesia/106" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            bacadata.bappenas.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 3 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Ministry of National Development Planning (Bappenas). (2024). <em>Indonesia blue economy roadmap</em> (2nd ed.). Bappenas.{' '}
                          <a 
                            href="https://perpustakaan.bappenas.go.id/e-library/file_upload/koleksi/dokumenbappenas/konten/Upload%20Terbaru/EBOOK%20ENG%2017102024_Indonesia%20Blue%20Economy%20Roadmap-2nd%20Edition.pdf" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            perpustakaan.bappenas.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 4 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Astri, C., Tanaya, S., Yusra, A., & Asyraf, A. (2026, June 3). <em>From margins to inclusion: Why GEDSI perspectives matter for Indonesia's shrimp aquaculture sector</em>. WRI Indonesia.{' '}
                          <a 
                            href="https://wri-indonesia.org/en/insights/margins-inclusion-why-gedsi-perspectives-matter-indonesias-shrimp-aquaculture-sector-0" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            wri-indonesia.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 5 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Vanessa. (2024, March 8). <em>Believing women can do shrimp farming, Mrs Saraiyah leads 40 women in her farming group</em>. JALA.{' '}
                          <a 
                            href="https://jala.tech/blog/farmers-stories/mrs-saraiyah-leads-40-women-farming-group" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            jala.tech <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 6 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Fitriani, M. E. (2018). <em>Sustainable supply chain analysis of shrimp in Indonesia to meet European market demand</em> [Master's thesis, Wageningen University & Research]. Groen Kennisnet.
                        </div>

                        {/* Citation 7 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Asian Development Bank. (n.d.). <em>Infrastructure improvement for shrimp aquaculture project (Project No. 55020-001)</em>. Retrieved July 22, 2026, from{' '}
                          <a 
                            href="https://www.adb.org/projects/55020-001/main" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            www.adb.org/projects/55020-001/main <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentSector.id === 'seaweed' && (
                  <div className="space-y-6">
                    {/* Seaweed map moved to top */}
                    <SeaweedAquacultureMap />

                    {/* National Export & Export Potential Grid */}
                    <div className="space-y-4">
                      {/* Top part: National Export Potential & Realized vs. Potential Gap side-by-side */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Box 1: National Export */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              National Export (Seaweed 2024)
                            </span>
                            <div className="bg-emerald-50/40 border border-emerald-150 rounded-xl p-3 space-y-2">
                              <div className="flex items-baseline gap-1">
                                <span className="text-[17px] font-serif font-black text-emerald-950 leading-none">
                                  USD 360.4M
                                </span>
                                <span className="text-[9px] text-emerald-700 font-mono font-medium">Export Value</span>
                              </div>
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                Based on KKP 2024 Export data, the country's combined seaweed export was <strong className="text-emerald-950 font-black">USD 360.4 million</strong>, of which <strong className="text-emerald-950 font-bold">85%</strong> was exported out of South Sulawesi and East Java.
                              </p>
                              <div className="flex flex-wrap gap-1.5 pt-0.5">
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">85% Out of South Sulawesi & East Java</span>
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 font-mono text-[9px] font-bold rounded-md border border-emerald-200">KKP 2024 Data</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                            <span>Export Metrics</span>
                          </div>
                        </div>

                        {/* Box 2: Export Potential */}
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-2">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Export Potential
                            </span>
                            <div className="bg-amber-50/45 border border-amber-150 rounded-xl p-3 space-y-2">
                              <p className="text-[11px] text-slate-750 leading-normal font-sans">
                                Recorded export value heavily <strong className="text-amber-900 font-bold">reflects raw/dried seaweed</strong> leaving the country unprocessed. While Bappenas Export Potential Metrics highlight seaweed farming as <strong className="text-amber-900 font-bold">high-potential</strong> for coastal communities, domestic processing capability is low, with over <strong className="text-amber-900 font-bold">90% of seaweed exported in raw form</strong>, leaving substantial value unrealized in downstream sectors like bioplastics, cosmetics, and food texturizers.
                              </p>
                              <div className="text-[9.5px] font-mono text-amber-900 bg-amber-100/50 rounded-md p-2 border border-amber-200/50 flex items-center gap-1.5 leading-tight">
                                <Info className="h-3 w-3 text-amber-700 shrink-0" />
                                <span>High-yield raw exports with low domestic processing capture</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <span>Export Gap Analysis</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Two export tables next to each other */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left: Top Export Regions */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Regions
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                              2024 Trade Data
                            </span>
                          </div>
                          
                          <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-100 text-xs">
                              <thead>
                                <tr className="text-left font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                                  <th className="pb-2">Region</th>
                                  <th className="pb-2 text-right">USD (Value)</th>
                                  <th className="pb-2 text-right">Concentration</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 font-sans">
                                {[
                                  { region: 'South Sulawesi', value: 142500000.00, concentration: '39.5%' },
                                  { region: 'East Nusa Tenggara', value: 85400000.00, concentration: '23.7%' },
                                  { region: 'North Kalimantan', value: 48200000.00, concentration: '13.4%' },
                                  { region: 'West Nusa Tenggara', value: 38700000.00, concentration: '10.7%' },
                                  { region: 'Southeast Sulawesi', value: 31500000.00, concentration: '8.7%' }
                                ].map((item, idx) => {
                                  return (
                                    <tr key={idx} className="hover:bg-slate-50/50">
                                      <td className="py-2.5 font-semibold text-slate-700 flex items-center gap-1.5">
                                        <span className="text-[9px] font-mono text-slate-400">#{idx + 1}</span>
                                        {item.region}
                                      </td>
                                      <td className="py-2.5 text-right font-mono font-bold text-slate-900">
                                        ${item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      </td>
                                      <td className="py-2.5 text-right font-mono font-bold text-indigo-700">
                                        {item.concentration}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Right: Top Export Destinations */}
                      <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-3 shadow-3xs flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Top Export Destinations (Global)
                            </span>
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                              International
                            </span>
                          </div>
                          
                          <div className="space-y-2.5 pt-1">
                            {[
                              { name: 'China', val: 288320000.00, pct: '80%', color: 'bg-emerald-600' },
                              { name: 'South Korea', val: 28832000.00, pct: '8%', color: 'bg-teal-500' },
                              { name: 'Chile', val: 14416000.00, pct: '4%', color: 'bg-cyan-500' },
                              { name: 'Vietnam', val: 10812000.00, pct: '3%', color: 'bg-sky-400' },
                              { name: 'United States', val: 7208000.00, pct: '2%', color: 'bg-indigo-350' }
                            ].map((market, idx) => {
                              const maxVal = 288320000.00;
                              const barPct = (market.val / maxVal) * 100;
                              return (
                                <div key={idx} className="space-y-1">
                                  <div className="flex justify-between items-center text-[10.5px]">
                                    <span className="font-sans font-bold text-slate-700 flex items-center gap-1.5">
                                      <span className="text-[9px] text-slate-400 font-mono">#{idx+1}</span> {market.name}
                                      <span className="text-[9px] font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded">{market.pct}</span>
                                    </span>
                                    <span className="font-mono font-semibold text-slate-900">
                                      ${market.val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </span>
                                  </div>
                                  <div className="h-1.5 w-full bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full ${market.color} rounded-full`}
                                      style={{ width: `${barPct}%` }}
                                    />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-850 uppercase tracking-wider leading-none border-t border-slate-100 pt-3 mt-3">
                          <Globe className="h-3.5 w-3.5 shrink-0" />
                          <span>Export Market Profile</span>
                        </div>
                      </div>
                    </div>

                    {/* Citations & Reference Section */}
                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-3xs">
                      <div className="flex items-center justify-between border-b border-slate-150 pb-2">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                          Citations & Data Sources
                        </span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-250">
                          APA References
                        </span>
                      </div>
                      
                      <div className="space-y-3.5 text-[11px] text-slate-600">
                        {/* Citation 1 */}
                        <div className="pl-4 -indent-4 pt-1">
                          Kementerian Kelautan dan Perikanan [Ministry of Marine Affairs and Fisheries]. (2024). <em>Statistik ekspor seaweed nasional [National seaweed export statistics]</em> [Data set]. Portal Data KKP. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://portaldata.kkp.go.id" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            portaldata.kkp.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 2 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Kementerian PPN/Bappenas [Ministry of National Development Planning]. (n.d.). <em>Dasbor potensi ekspor perikanan budidaya [Aquaculture export potential dashboard]</em>. BacaData. Retrieved July 15, 2026, from{' '}
                          <a 
                            href="https://bacadata.bappenas.go.id" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            bacadata.bappenas.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 3 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          Ministry of National Development Planning (Bappenas). (2024). <em>Indonesia blue economy roadmap</em> (2nd ed.). Bappenas.{' '}
                          <a 
                            href="https://perpustakaan.bappenas.go.id" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            perpustakaan.bappenas.go.id <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 4 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          UNCTAD. (2023). <em>Seaweed value chain analysis in developing nations: Challenges and scaling pathways for Indonesia</em>. United Nations Conference on Trade and Development.{' '}
                          <a 
                            href="https://unctad.org" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-0.5 font-semibold break-all"
                          >
                            unctad.org <ChevronRight className="h-2.5 w-2.5 inline" />
                          </a>
                        </div>

                        {/* Citation 5 */}
                        <div className="pl-4 -indent-4 border-t border-slate-100 pt-2.5">
                          MARI Oceans. (2024, May 15). <em>Scaling regenerative seaweed farming in coastal communities of East Nusa Tenggara (NTT)</em>. Case Study Publications.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentSector.id === 'ecotourism' && (
                  <EcotourismVisual />
                )}

                {currentSector.id !== 'crab' && currentSector.id !== 'shrimp' && currentSector.id !== 'seaweed' && currentSector.id !== 'ecotourism' && (
                  <>
                    <div className={`grid grid-cols-1 ${currentSector.id === 'fisheries' ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4`}>
                      {/* New Box for Fisheries: Small-Scale Market Share */}
                      {currentSector.id === 'fisheries' && (
                        <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-bold text-sky-700 uppercase tracking-wider block leading-tight">
                              Small-Scale Market Share
                            </span>
                            <p className="text-xs text-slate-750 font-medium leading-relaxed font-sans">
                              {currentSector.smallScaleMarketShare}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-sky-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                            <Waves className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                            <span>Market share</span>
                          </div>
                        </div>
                      )}

                      {/* Registry Profile */}
                      <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                            Registered vs. Unregistered SMEs
                          </span>
                          <p className="text-xs text-slate-700 font-medium font-mono leading-relaxed">
                            {currentSector.id === 'fisheries' ? "" : (currentSector.registeredVsUnregisteredMSMEs || <span className="text-slate-400 italic font-sans font-normal">To be filled in later with writings and data...</span>)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-sky-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                          <Building2 className="h-3.5 w-3.5 shrink-0" />
                          <span>Formalization profile</span>
                        </div>
                      </div>

                      {/* Estimated Annual Market Value */}
                      <div className="bg-white border border-slate-200 p-4.5 rounded-2xl space-y-2 shadow-3xs flex flex-col justify-between min-h-[100px]">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                            Estimated Annual Market Value
                          </span>
                          <p className="text-xs text-slate-700 font-medium font-mono leading-relaxed">
                            {currentSector.id === 'fisheries' ? "" : (currentSector.estimatedAnnualMarketValue || <span className="text-slate-400 italic font-sans font-normal">To be filled in later with writings and data...</span>)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 uppercase tracking-wider leading-none border-t border-slate-100 pt-2.5 mt-2">
                          <DollarSign className="h-3.5 w-3.5 shrink-0" />
                          <span>Commercial scale</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-slate-500 bg-slate-50 border border-slate-150 px-3.5 py-2.5 rounded-xl font-mono">
                      <MapPin className="h-3.5 w-3.5 text-sky-600 shrink-0" />
                      <span className="font-bold text-slate-600">Primary Locations:</span>
                      <span>{currentSector.locations || <span className="text-slate-400 italic font-sans font-normal">To be filled in later with writings and data...</span>}</span>
                    </div>
                  </>
                )}

                {/* Key Government Policies and Government Titles for Small-Scale Fisheries */}
                {currentSector.id === 'fisheries' && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider font-mono">
                      Governance & Policy Framework
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Policies */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold text-sky-850 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                          <ClipboardCheck className="h-4 w-4 text-sky-600" /> Key Government Policies
                        </span>
                        <ul className="space-y-2.5">
                          {governmentPolicies.map((p, idx) => (
                            <li key={idx} className="text-xs text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-150 shadow-3xs">
                              <strong className="text-slate-900 block font-serif mb-0.5 leading-snug">{p.title}</strong>
                              <span className="text-slate-600 font-sans text-[11px] leading-relaxed block">{p.policy}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Titles */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold text-sky-850 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                          <Building2 className="h-4 w-4 text-sky-600" /> Key Government Titles
                        </span>
                        <ul className="space-y-2.5">
                          {governmentTitles.map((t, idx) => (
                            <li key={idx} className="text-xs text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-150 shadow-3xs">
                              <strong className="text-slate-900 block font-serif mb-0.5 leading-snug">{t.title}</strong>
                              <span className="text-slate-600 font-sans text-[11px] leading-relaxed block">{t.agency}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

      </div>
    </div>
  );
}
