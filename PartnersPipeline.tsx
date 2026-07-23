import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { initialPipelineProjects } from '../data/pipelineData';
import { 
  Users, Handshake, Network, Briefcase, Plus, Search, Filter, MapPin, 
  DollarSign, Percent, ArrowUpRight, CheckCircle2, AlertCircle, Info,
  Bookmark, Sliders, FileText, ChevronRight, HelpCircle, HeartHandshake, Wheat, Globe, Waves, Activity
} from 'lucide-react';

interface Partner {
  id: string;
  name: string;
  type: 'Government' | 'NGO' | 'Private Sector' | 'Global Coalition';
  role: string;
  focusRegion: string;
  initiatives: string[];
  logoBg: string;
  description: string;
  website?: string;
}

export interface PipelineProject {
  id: string;
  name: string;
  segment: 'Aquaculture' | 'Blue Food' | 'Ecotourism' | 'Logistics & Supply Chain';
  region: string;
  partner: string;
  ticketSize: number;
  ticketSizeSource: string;
  stage: 'Sourcing' | 'Due Diligence' | 'Structuring' | 'Investment-Ready';
  genderImpact: number; // percentage of female employment / empowerment
  genderImpactSource: string;
  description: string;
  barriersAddressed: string[];
  sdgAligned: number[]; // SDG numbers
  website?: string;
  iixEngagement?: {
    role: string;
    partnerType: string;
    dealSize: string;
    capitalType: string;
    stage: string;
  };
}

import { ADVISORY_DATA } from './IIXTeamAdvisory';
import { provincesData } from './IndonesiaIndexMap';

// Map project regions to provincesData IDs
export const getProvinceForProject = (region: string) => {
  const r = region.toLowerCase();
  if (r.includes('ntt') || r.includes('nusa tenggara')) {
    return provincesData.find(p => p.id === 'east_nusa_tenggara');
  }
  if (r.includes('kalimantan')) {
    if (r.includes('east') || r.includes('berau')) return provincesData.find(p => p.id === 'east_kalimantan');
    if (r.includes('west')) return provincesData.find(p => p.id === 'west_kalimantan');
    if (r.includes('south')) return provincesData.find(p => p.id === 'south_kalimantan');
    if (r.includes('central')) return provincesData.find(p => p.id === 'central_kalimantan');
    return provincesData.find(p => p.id === 'east_kalimantan');
  }
  if (r.includes('papua') || r.includes('raja ampat')) {
    return provincesData.find(p => p.id === 'west_papua');
  }
  if (r.includes('sulawesi')) {
    if (r.includes('north') || r.includes('bitung')) return provincesData.find(p => p.id === 'north_sulawesi');
    if (r.includes('south')) return provincesData.find(p => p.id === 'south_sulawesi');
    if (r.includes('central')) return provincesData.find(p => p.id === 'central_sulawesi');
    if (r.includes('southeast')) return provincesData.find(p => p.id === 'southeast_sulawesi');
    return provincesData.find(p => p.id === 'north_sulawesi');
  }
  if (r.includes('west java') || r.includes('cirebon') || r.includes('bandung')) {
    return provincesData.find(p => p.id === 'west_java');
  }
  if (r.includes('east java') || r.includes('sidoarjo') || r.includes('surabaya')) {
    return provincesData.find(p => p.id === 'east_java');
  }
  if (r.includes('central java') || r.includes('semarang')) {
    return provincesData.find(p => p.id === 'central_java');
  }
  if (r.includes('jakarta') || r.includes('thousand islands')) {
    return provincesData.find(p => p.id === 'jakarta');
  }
  if (r.includes('bali') || r.includes('badung') || r.includes('denpasar')) {
    return provincesData.find(p => p.id === 'bali');
  }
  if (r.includes('yogyakarta')) {
    return provincesData.find(p => p.id === 'yogyakarta');
  }
  return null;
};

// Filter ADVISORY_DATA to match the project's segment
export const getMatchingSourcingActions = (segment: string) => {
  let targetSector = "Sector-Agnostic";
  if (segment === 'Aquaculture') {
    targetSector = 'Aquaculture';
  } else if (segment === 'Blue Food' || segment === 'Logistics & Supply Chain') {
    targetSector = 'Fisheries';
  } else if (segment === 'Ecotourism') {
    targetSector = 'Tourism';
  }

  return ADVISORY_DATA.filter(item => {
    const isSourcing = item.team === 'Impact Partners' || item.stage === 'Sourcing';
    if (!isSourcing) return false;

    const s = item.sector.toLowerCase();
    const t = targetSector.toLowerCase();

    return s.includes(t) || s.includes('sector-agnostic') || (t === 'fisheries' && s.includes('fisheries')) || (t === 'tourism' && s.includes('tourism'));
  });
};

// Generate dynamic regional and industry highlights and concerns
export const getRegionalHighlightsAndConcerns = (province: any, segment: string) => {
  const isAquaculture = segment === 'Aquaculture';
  const isTourism = segment === 'Ecotourism';
  const isFisheries = segment === 'Blue Food' || segment === 'Logistics & Supply Chain';

  const highlights: string[] = [];
  const concerns: string[] = [];

  // Policy insights
  if (province.policy >= 0.70) {
    highlights.push(`Robust local policy corridor (policy score: ${(province.policy * 100).toFixed(0)}%) stabilizes local cooperative operations and simplifies concession approvals.`);
  } else {
    concerns.push(`Regulatory friction: Lower policy score (${(province.policy * 100).toFixed(0)}%) suggests possible local administrative delays in licensing or formal rights registration.`);
  }

  // Ecology insights
  if (province.ecology >= 0.40) {
    highlights.push(`Ecosystem health: Rich ecological capital (score: ${(province.ecology * 100).toFixed(0)}%) provides excellent natural resources for long-term project longevity.`);
  } else {
    concerns.push(`Climate vulnerability: Low ecology score (${(province.ecology * 100).toFixed(0)}%) underscores severe habitat erosion or storm risks. Biosecurity and risk-mitigation measures are critical.`);
  }

  // Economy & Industry Specific insights
  if (isAquaculture) {
    if (province.economy >= 0.45) {
      highlights.push(`Market viability: Strong local economic scores for marine culture signify reliable trade channels and low feed supply chain risk.`);
    } else {
      concerns.push(`Supply volatility: High commercial risk for aquaculture due to underdeveloped infrastructure and lack of post-harvest aggregation.`);
    }
  } else if (isFisheries) {
    if (province.economy >= 0.45) {
      highlights.push(`Logistics infrastructure: Good cold chain aggregation capacity with nearby fish ports reduces post-harvest product degradation risks.`);
    } else {
      concerns.push(`Infrastructure barrier: High distance-to-TPI or poor cold-chain connectivity increases pricing pressure and supply margins.`);
    }
  } else if (isTourism) {
    if (province.subdimensions?.tourism && province.subdimensions.tourism >= 0.40) {
      highlights.push(`Marine tourism demand: Healthy local tourism activity and active sustainable planning support stable ecotourism cash-flows.`);
    } else {
      concerns.push(`Visitor dependency: Moderate tourist density and transport constraints make ecotourism revenues highly sensitive to seasonal weather shocks.`);
    }
  }

  // Social insights
  if (province.social >= 0.45) {
    highlights.push(`Social capital: Strong gender inclusion and cooperative readiness scores (${(province.social * 100).toFixed(0)}%) simplify community-led onboarding and impact reporting.`);
  } else {
    concerns.push(`Capacity deficit: Fragmented community organization requires intensive capacity building and gender-lens coaching before disbursement.`);
  }

  // Safe defaults
  if (highlights.length === 0) {
    highlights.push(`Geographical fit: Aligned with standard sustainable blue development initiatives in the ${province.island} region.`);
  }
  if (concerns.length === 0) {
    concerns.push(`General monitoring: Track weather seasonality and fuel price index during peak monsoon transitions.`);
  }

  return { 
    highlights: highlights.slice(0, 2), 
    concerns: concerns.slice(0, 2) 
  };
};

export default function PartnersPipeline() {
  // Static robust partners list
  const initialPartners: Partner[] = [
    {
      id: 'kkp',
      name: 'Ministry of Marine Affairs & Fisheries (KKP)',
      type: 'Government',
      role: 'Regulatory oversight, spatial tracking data, and cooperative formalization.',
      focusRegion: 'National Scale (All WPP Zones)',
      initiatives: [
        'Licensing and vessel certifications for smallholder fishing cooperatives.',
        'Socio-economic database tracking through SIDAKO and KUSUKA portals.',
        'Establishing WPP-specific sustainable catch quotas and harvest strategies.'
      ],
      logoBg: 'bg-blue-100 text-blue-800 border-blue-200',
      description: 'The federal marine regulator of Indonesia, key to establishing formal rights, cooperative structures, and spatial planning overlays for legal blue investments.',
      website: 'https://kkp.go.id/'
    },
    {
      id: 'ykan',
      name: 'Yayasan Konservasi Alam Nusantara (YKAN)',
      type: 'NGO',
      role: 'Science-based conservation planning, reef-positive concession advisory, and MPA mapping.',
      focusRegion: 'NTT (Savu Sea), East Kalimantan, Raja Ampat',
      initiatives: [
        'Co-designing sustainable seaweed cultivation frameworks with smallholders.',
        'Marine Protected Area (MPA) monitoring and side-boundary surveillance.',
        'Empowering coastal communities via community-led conservation concessions.'
      ],
      logoBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      description: 'An Indonesian NGO affiliate of The Nature Conservancy (TNC), providing unmatched scientific expertise on coral health, blue food pathways, and climate-resilience indicators.',
      website: 'https://www.ykan.or.id/'
    },
    {
      id: 'rare',
      name: 'Rare Indonesia',
      type: 'NGO',
      role: 'Rights-based nearshore fisheries management (MA+R) and financial capacity building.',
      focusRegion: 'Southeast Sulawesi, Maluku, West Papua',
      initiatives: [
        'Establishing Managed Access & Reef Reserves (MA+R) for local smallholders.',
        'Conducting coastal savings clubs and financial literacy training for women.',
        'Designing micro-insurance frameworks to shield fishers from weather volatility.'
      ],
      logoBg: 'bg-sky-100 text-sky-800 border-sky-200',
      description: 'A global conservation agency focused on behavioral science and localized nearshore fisheries management, ensuring community co-management models remain highly robust.',
      website: 'https://rare.org/country/indonesia/'
    },
    {
      id: 'bappenas',
      name: 'BAPPENAS (National Development Planning)',
      type: 'Government',
      role: 'National blue economy roadmapping, SDG alignment, and sovereign policy corridors.',
      focusRegion: 'National Scale (Policy Overlay)',
      initiatives: [
        'Drafting and scaling the official Indonesia Blue Economy Roadmap (V2).',
        'Directing the Indonesia Emas 2045 vision targets (15.0% GDP blue economy contribution).',
        'Structuring sovereign blended-finance corridors and SDG budget alignments.'
      ],
      logoBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      description: 'The national planning agency coordinating Indonesia’s structural economic shifts, defining targets, and structuring strategic public-private partnerships.',
      website: 'https://www.bappenas.go.id/'
    },
    {
      id: 'fishlog',
      name: 'Fishlog / Nusamarin',
      type: 'Private Sector',
      role: 'Digital traceability, cold chain aggregation, and market linkages.',
      focusRegion: 'Java, Bali, North Sulawesi (Bitung), Maluku',
      initiatives: [
        'Deploying digital inventory tools to record catch quality and storage conditions.',
        'Aggregating local cold storages to build reliable, high-yield regional logistics hubs.',
        'Securing direct off-take contracts with fair-trade global seafood importers.'
      ],
      logoBg: 'bg-amber-100 text-amber-800 border-amber-200',
      description: 'Pioneering Indonesian blue-tech startups building a digital ecosystem to streamline cold chain logistics, reduce post-harvest waste, and secure premium prices for local fishers.',
      website: 'https://fishlogco.com/'
    },
    {
      id: 'berikan',
      name: 'Berikan Protein Initiative',
      type: 'Private Sector',
      role: 'Blue protein processing, nutritional equity, and community buy-back agreements.',
      focusRegion: 'West Java, NTT, Maluku',
      initiatives: [
        'Converting underutilized commercial capture fish into premium protein hydrolysates.',
        'Supporting local schools in coastal areas to combat childhood stunting.',
        'Offering stable price guarantees and buy-back contracts for smallholders.'
      ],
      logoBg: 'bg-rose-100 text-rose-800 border-rose-200',
      description: 'A high-impact social enterprise focused on blue food, utilizing circular processing facilities to solve nutritional poverty and create alternative coastal livelihoods.',
      website: 'https://berikanprotein.org/'
    },
    {
      id: 'aruna',
      name: 'Aruna Indonesia',
      type: 'Private Sector',
      role: 'Integrated fisheries commerce, supply chain digitalization, and fair-trade community empowerment.',
      focusRegion: 'National (31+ provinces)',
      initiatives: [
        'Connecting small-scale fishers directly to global and domestic B2B seafood markets.',
        'Deploying Aruna Hubs to digitize transaction logs, pricing transparency, and catch quality.',
        'Championing women integration in coastal processing hubs with fair wages and safety gear.'
      ],
      logoBg: 'bg-sky-100 text-sky-800 border-sky-200',
      description: 'The largest integrated fisheries commerce in Indonesia, revolutionizing the marine supply chain through digital technology, fair trade standards, and robust gender-lens community participation.',
      website: 'https://aruna.id/id/the-largest-integrated-fisheries-commerce-in-indonesia-bahasa/'
    }
  ];

  // Pipeline investment registry
  const [pipeline, setPipeline] = useState<PipelineProject[]>(initialPipelineProjects);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'network' | 'pipeline'>('pipeline');
  const [selectedProject, setSelectedProject] = useState<PipelineProject | null>(pipeline[0] || null);

  // New pipeline form state
  const [formOpen, setFormOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSegment, setNewSegment] = useState<'Aquaculture' | 'Blue Food' | 'Ecotourism' | 'Logistics & Supply Chain'>('Aquaculture');
  const [newRegion, setNewRegion] = useState('');
  const [newPartner, setNewPartner] = useState('');
  const [newTicketSize, setNewTicketSize] = useState('250000');
  const [newTicketSizeSource, setNewTicketSizeSource] = useState('Proposer Assessment 2026');
  const [newStage, setNewStage] = useState<'Sourcing' | 'Due Diligence' | 'Structuring' | 'Investment-Ready'>('Sourcing');
  const [newGenderImpact, setNewGenderImpact] = useState('50');
  const [newGenderImpactSource, setNewGenderImpactSource] = useState('User Self-reported Impact Baseline 2026');
  const [newDescription, setNewDescription] = useState('');

  // Handle form submission
  const handleAddPipeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newRegion) return;

    const newProj: PipelineProject = {
      id: `pipe-${Date.now()}`,
      name: newName,
      segment: newSegment,
      region: newRegion,
      partner: newPartner || 'Independent / Public Registry',
      ticketSize: Number(newTicketSize) || 250000,
      ticketSizeSource: newTicketSizeSource || 'Proposer Assessment 2026',
      stage: newStage,
      genderImpact: Number(newGenderImpact) || 50,
      genderImpactSource: newGenderImpactSource || 'User Self-reported Impact Baseline 2026',
      description: newDescription || 'No description provided.',
      barriersAddressed: ['Informal coastal business practices', 'Sourcing financial constraints'],
      sdgAligned: [1, 5, 8, 14]
    };

    setPipeline([newProj, ...pipeline]);
    setSelectedProject(newProj);
    setFormOpen(false);

    // Reset form
    setNewName('');
    setNewRegion('');
    setNewPartner('');
    setNewTicketSize('250000');
    setNewTicketSizeSource('Proposer Assessment 2026');
    setNewStage('Sourcing');
    setNewGenderImpact('50');
    setNewGenderImpactSource('User Self-reported Impact Baseline 2026');
    setNewDescription('');
  };

  // Filter pipeline projects
  const filteredProjects = useMemo(() => {
    return pipeline.filter((proj) => {
      const matchesSearch = 
        proj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.partner.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSegment = selectedSegment === 'All' || proj.segment === selectedSegment;

      return matchesSearch && matchesSegment;
    });
  }, [pipeline, searchTerm, selectedSegment]);

  // Aggregate stats
  const stats = useMemo(() => {
    const totalValue = pipeline.reduce((acc, curr) => acc + curr.ticketSize, 0);
    const avgGenderImpact = pipeline.reduce((acc, curr) => acc + curr.genderImpact, 0) / pipeline.length;
    const readyProjects = pipeline.filter(p => p.stage === 'Investment-Ready').length;
    return {
      totalValue,
      avgGenderImpact: Math.round(avgGenderImpact),
      readyProjects,
      totalCount: pipeline.length
    };
  }, [pipeline]);

  // Map SDG number to icon/color
  const renderSDGBadge = (sdg: number) => {
    const sdgDetails: Record<number, { name: string; color: string; icon: any }> = {
      1: { name: 'SDG 1: No Poverty', color: 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100', icon: HeartHandshake },
      2: { name: 'SDG 2: Zero Hunger', color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100', icon: Wheat },
      5: { name: 'SDG 5: Gender Equality', color: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100', icon: Users },
      8: { name: 'SDG 8: Decent Work', color: 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100', icon: Briefcase },
      12: { name: 'SDG 12: Responsible Consumption', color: 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100', icon: Activity },
      13: { name: 'SDG 13: Climate Action', color: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100', icon: Globe },
      14: { name: 'SDG 14: Life Below Water', color: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100', icon: Waves },
    };

    const details = sdgDetails[sdg] || { name: `SDG ${sdg}`, color: 'bg-slate-50 text-slate-700 border-slate-200', icon: Info };
    const IconComponent = details.icon;

    return (
      <div key={sdg} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-all ${details.color}`}>
        <IconComponent className="h-3 w-3 shrink-0" />
        <span>{details.name}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16 max-w-6xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-sky-800 uppercase block mb-2">
            Ecosystem Integration
          </span>
          <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight md:text-4xl">
            Partners & Pipeline
          </h1>
          <p className="text-xs md:text-sm text-slate-500 max-w-2xl leading-relaxed mt-2 font-medium">
            Active pipeline sourcing, stakeholder coordination registry, and transaction readiness tracking aligned directly with the IIX Indonesia Playbook.
          </p>
        </div>

        {/* Local Tab Navigation */}
        <div className="bg-slate-100 p-1 rounded-xl border border-slate-200/60 inline-flex self-start md:self-auto shrink-0">
          <button
            onClick={() => { setActiveTab('pipeline'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'pipeline'
                ? 'bg-white text-sky-900 shadow-xs font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Briefcase className="h-4 w-4" />
            <span>Investment Pipeline</span>
          </button>
          <button
            onClick={() => { setActiveTab('network'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'network'
                ? 'bg-white text-sky-900 shadow-xs font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Network className="h-4 w-4" />
            <span>Strategic Partner Network</span>
          </button>
        </div>
      </div>

      {activeTab === 'pipeline' ? (
        <div className="space-y-6">
          {/* Dashboard Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Sourced Ventures</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-serif font-bold text-slate-850">
                  {stats.totalCount}
                </span>
                <span className="text-[10px] text-indigo-600 font-mono font-bold">ACTIVE</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">Pipeline opportunities mapped</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Average Gender Impact</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-serif font-bold text-sky-800">{stats.avgGenderImpact}%</span>
                <span className="text-[10px] text-indigo-500 font-mono font-bold">W-LENS</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">Average female employment density</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Investment Ready</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-serif font-bold text-emerald-700">{stats.readyProjects}</span>
                <span className="text-xs text-slate-400 font-medium">/ {stats.totalCount} active</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium">Qualified playbooks applied</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div className="space-y-1">
                <span className="text-[9px] font-mono font-bold text-sky-400 uppercase tracking-widest block">Direct Pipeline Actions</span>
                <h4 className="text-sm font-serif font-bold text-slate-100">Intake Sourced Venture</h4>
              </div>
              <button
                onClick={() => setFormOpen(true)}
                className="w-full mt-3 bg-white hover:bg-sky-50 text-slate-900 text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Sourced Pipeline</span>
              </button>
            </div>
          </div>

          {/* Sourcing Modal / Slide-over Form */}
          <AnimatePresence>
            {formOpen && (
              <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 max-w-lg w-full shadow-2xl relative space-y-6"
                >
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Handshake className="h-5 w-5 text-indigo-600" />
                      <h3 className="text-lg font-serif font-bold text-slate-900">Sourcing: Propose Blue Venture</h3>
                    </div>
                    <button
                      onClick={() => setFormOpen(false)}
                      className="text-slate-400 hover:text-slate-600 text-sm font-bold uppercase tracking-wider bg-slate-50 hover:bg-slate-100 p-1 rounded-md cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  <form onSubmit={handleAddPipeline} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block">Venture Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g., Alor Ecotourism Co-op"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block">Coastal Segment</label>
                        <select
                          value={newSegment}
                          onChange={(e: any) => setNewSegment(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-white"
                        >
                          <option value="Aquaculture">Aquaculture (Seaweed/Fish)</option>
                          <option value="Blue Food">Blue Food (Protein Processing)</option>
                          <option value="Ecotourism">Ecotourism Concession</option>
                          <option value="Logistics & Supply Chain">Logistics & Supply Chain</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block">Geographic Location *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g., West Timor, NTT"
                          value={newRegion}
                          onChange={(e) => setNewRegion(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block">Key Sourcing Partner</label>
                        <input
                          type="text"
                          placeholder="e.g., Rare Indonesia / YKAN"
                          value={newPartner}
                          onChange={(e) => setNewPartner(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block text-xs">Opportunity Status</label>
                        <select
                          value={newStage}
                          onChange={(e: any) => setNewStage(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-white text-xs"
                        >
                          <option value="Sourcing">Sourced Pipeline</option>
                          <option value="Investment-Ready">Top Opportunity (High Impact & Ready)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block text-xs">Gender-Lens Data Source</label>
                        <input
                          type="text"
                          placeholder="e.g., Women's Cooperative Union Census 2024"
                          value={newGenderImpactSource}
                          onChange={(e) => setNewGenderImpactSource(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="font-bold text-slate-700 uppercase tracking-wider block text-xs">Gender-Lens Representation ({newGenderImpact}%)</label>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={newGenderImpact}
                        onChange={(e) => setNewGenderImpact(e.target.value)}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <span className="text-[10px] text-slate-500 italic block mt-1">Estimating percentage of female cooperative members or local female beneficiaries.</span>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700 uppercase tracking-wider block text-xs">Venture Overview & Social Target</label>
                      <textarea
                        rows={3}
                        placeholder="Briefly state business model, operational target, and direct social/climate barriers targeted."
                        value={newDescription}
                        onChange={(e) => setNewDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50 resize-none text-xs"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all shadow-md cursor-pointer mt-2 text-xs"
                    >
                      Propose Sourced Asset
                    </button>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Filter Bar & Pipeline Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Interactive Sourced Pipeline Table & Filters */}
            <div className="lg:col-span-2 space-y-4">
              
              {/* Dynamic Filter Controls */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs flex flex-col md:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search pipeline projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-sky-600 bg-slate-50/50 font-medium"
                  />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto shrink-0 justify-between md:justify-start">
                  <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[10px] font-bold">
                    <Filter className="h-3 w-3" />
                    <span>SEGMENT</span>
                  </div>
                  <select
                    value={selectedSegment}
                    onChange={(e) => setSelectedSegment(e.target.value)}
                    className="px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs bg-white text-slate-700 focus:outline-none"
                  >
                    <option value="All">All Segments</option>
                    <option value="Aquaculture">Aquaculture</option>
                    <option value="Blue Food">Blue Food</option>
                    <option value="Ecotourism">Ecotourism</option>
                    <option value="Logistics & Supply Chain">Logistics</option>
                  </select>
                </div>
              </div>

              {/* Grid of Sourced Projects */}
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {filteredProjects.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-2">
                    <Info className="h-8 w-8 text-slate-300 mx-auto" />
                    <p className="text-xs font-semibold">No pipeline projects found matching search guidelines.</p>
                  </div>
                ) : (
                  filteredProjects.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      className={`p-4 bg-white border rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row justify-between gap-4 hover:border-sky-300 hover:shadow-2xs ${
                        selectedProject?.id === proj.id 
                          ? 'border-sky-700 ring-1 ring-sky-700 bg-sky-50/10' 
                          : 'border-slate-200 shadow-3xs'
                      }`}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                            proj.segment === 'Aquaculture' ? 'bg-emerald-50 text-emerald-700' :
                            proj.segment === 'Blue Food' ? 'bg-rose-50 text-rose-700' :
                            proj.segment === 'Ecotourism' ? 'bg-amber-50 text-amber-700' :
                            'bg-indigo-50 text-indigo-700'
                          }`}>
                            {proj.segment}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 font-semibold flex items-center gap-1">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {proj.region}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 leading-snug flex items-center gap-2 flex-wrap">
                          <span>{proj.name}</span>
                          {proj.iixEngagement && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 border border-sky-150 text-[8px] font-mono font-bold uppercase text-sky-850 tracking-wider shrink-0">
                              <HeartHandshake className="h-2.5 w-2.5 text-sky-600" />
                              Engaged Client
                            </span>
                          )}
                        </h3>

                        <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-2">
                          {proj.description}
                        </p>
                      </div>

                      <div className="flex sm:flex-col justify-between items-end sm:text-right shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">WEBSITE</span>
                          {proj.website ? (
                            <a 
                              href={proj.website} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              onClick={(e) => e.stopPropagation()}
                              className="text-sky-600 hover:text-sky-850 inline-flex items-center gap-0.5 text-[10px] font-mono font-bold hover:underline shrink-0 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-100 mt-0.5"
                            >
                              <Globe className="h-3 w-3 shrink-0 text-sky-500" />
                              <span>visit</span>
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </a>
                          ) : (
                            <span className="text-xs font-mono text-slate-400">Not Available</span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 mt-2">
                          {proj.stage === 'Investment-Ready' && (
                            <span className="text-[9px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-lg border bg-emerald-50 text-emerald-800 border-emerald-200 shadow-3xs">
                              Top Opportunity
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Selected Project In-depth Diagnostics and Applied Playbook Checklist */}
            <div className="space-y-6">
              {selectedProject ? (() => {
                const associatedProvince = getProvinceForProject(selectedProject.region);
                const { highlights: regionalHighlights, concerns: regionalConcerns } = associatedProvince 
                  ? getRegionalHighlightsAndConcerns(associatedProvince, selectedProject.segment) 
                  : { highlights: [], concerns: [] };

                return (
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs space-y-6">
                    
                    {/* Title and stage */}
                    <div className="space-y-2 border-b border-slate-100 pb-4">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-[9px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded uppercase tracking-wider">
                          Company Profile
                        </span>
                        {selectedProject.stage === 'Investment-Ready' && (
                          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 uppercase tracking-wide">
                            Top Opportunity
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-serif font-bold text-slate-900 leading-snug">
                        {selectedProject.name}
                      </h2>

                      <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-[10px] text-slate-500 font-mono font-semibold pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-indigo-500 shrink-0" />
                          {selectedProject.region}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                          Partner: {selectedProject.partner}
                        </span>
                      </div>
                    </div>

                    {/* Operational Target Block */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Venture Target</span>
                      <p className="text-xs text-slate-650 leading-relaxed font-medium">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* IIX Active Engagement Section */}
                    {selectedProject.iixEngagement && (
                      <div className="bg-sky-50/60 border border-sky-150 rounded-2xl p-4 space-y-3 shadow-3xs">
                        <div className="flex items-center gap-1.5">
                          <HeartHandshake className="h-4 w-4 text-sky-800 shrink-0" />
                          <span className="text-[10px] font-mono font-bold text-sky-850 uppercase tracking-wider">Active IIX Engagement</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Relationship</span>
                            <span className="font-bold text-slate-800 block">
                              {selectedProject.iixEngagement.role} <span className="text-[9px] font-normal text-slate-500 font-sans">{selectedProject.iixEngagement.partnerType}</span>
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Deal Size</span>
                            <span className="font-bold text-sky-700 font-mono block">{selectedProject.iixEngagement.dealSize}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Capital Type</span>
                            <span className="font-semibold text-slate-700 block">{selectedProject.iixEngagement.capitalType}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Engagement Stage</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-150 text-[10px] font-bold text-emerald-800 mt-0.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              {selectedProject.iixEngagement.stage}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Core Metrics comparison */}
                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Official Source / Cite</span>
                        <div className="pt-1 flex items-baseline">
                          {selectedProject.website ? (
                            <a 
                              href={selectedProject.website} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-sky-600 hover:text-sky-850 hover:underline bg-white px-2 py-1 rounded-lg border border-slate-200 shadow-3xs"
                            >
                              <Globe className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                              <span>visit website</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="text-xs font-mono text-slate-400">Not Available</span>
                          )}
                        </div>
                        <div className="text-[9px] text-slate-500 font-medium leading-snug pt-0.5 border-t border-slate-200/50 mt-1.5">
                          <span className="text-[8px] font-mono font-bold uppercase text-slate-400 block tracking-wider">Status</span>
                          <p className="font-semibold text-slate-700">
                            {selectedProject.stage === 'Investment-Ready' ? 'Playbook Applied & Verified' : 'Under Assessment'}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1 border-l border-slate-200 pl-4">
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Gender-Lens Share</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-base font-serif font-bold text-indigo-700">
                            {selectedProject.genderImpact}%
                          </span>
                          <span className="text-[9.5px] font-mono font-bold text-indigo-500">Beneficiary</span>
                        </div>
                        <div className="text-[9px] text-slate-500 font-medium leading-snug pt-0.5 border-t border-slate-200/50 mt-1">
                          <span className="text-[8px] font-mono font-bold uppercase text-slate-400 block tracking-wider">Source</span>
                          <p className="italic">{selectedProject.genderImpactSource}</p>
                        </div>
                      </div>
                    </div>

                    {/* Geographical Highlight Section */}
                    {associatedProvince && (
                      <div className="space-y-3 border-t border-slate-100 pt-5">
                        <div className="flex items-center gap-2">
                          <Waves className="h-4.5 w-4.5 text-sky-700 shrink-0" />
                          <span className="text-[9px] font-mono font-bold text-sky-850 uppercase tracking-widest">Geographical Highlight ({associatedProvince.name})</span>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-4 shadow-3xs">
                          {/* Index Metrics Row */}
                          <div className="grid grid-cols-4 gap-2 text-center">
                            <div className="bg-white border border-slate-100 rounded-xl py-2 px-1 shadow-4xs">
                              <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Policy</span>
                              <span className="text-xs font-serif font-bold text-slate-800">{(associatedProvince.policy * 100).toFixed(0)}%</span>
                            </div>
                            <div className="bg-white border border-slate-100 rounded-xl py-2 px-1 shadow-4xs">
                              <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Ecology</span>
                              <span className="text-xs font-serif font-bold text-slate-800">{(associatedProvince.ecology * 100).toFixed(0)}%</span>
                            </div>
                            <div className="bg-white border border-slate-100 rounded-xl py-2 px-1 shadow-4xs">
                              <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Economy</span>
                              <span className="text-xs font-serif font-bold text-slate-800">{(associatedProvince.economy * 100).toFixed(0)}%</span>
                            </div>
                            <div className="bg-white border border-slate-100 rounded-xl py-2 px-1 shadow-4xs">
                              <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block">Social</span>
                              <span className="text-xs font-serif font-bold text-slate-800">{(associatedProvince.social * 100).toFixed(0)}%</span>
                            </div>
                          </div>

                          {/* Regional Specific Highlights & Concerns */}
                          <div className="text-xs space-y-3">
                            <div className="space-y-1.5">
                              <span className="text-[8px] font-mono font-bold uppercase text-slate-400 tracking-wider block">Provincial Highlights (Blue Economy Index)</span>
                              <div className="text-slate-650 leading-relaxed font-medium space-y-1.5">
                                {regionalHighlights.map((hl, idx) => (
                                  <div key={idx} className="flex gap-2 items-start">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                    <span>{hl}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5 border-t border-slate-200/65 pt-3">
                              <span className="text-[8px] font-mono font-bold uppercase text-slate-400 tracking-wider block">Key Risks & Concerns</span>
                              <div className="text-slate-650 leading-relaxed font-medium space-y-1.5">
                                {regionalConcerns.map((cn, idx) => (
                                  <div key={idx} className="flex gap-2 items-start">
                                    <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                    <span>{cn}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SDG Alignment module (moved to the end) */}
                    <div className="space-y-3 border-t border-slate-100 pt-5">
                      <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">SDG Investment Alignment</span>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.sdgAligned.map(sdg => renderSDGBadge(sdg))}
                      </div>
                    </div>

                  </div>
                );
              })() : (
                <div className="bg-slate-100 border border-slate-200 rounded-3xl p-12 text-center text-slate-500 space-y-2">
                  <Info className="h-8 w-8 text-slate-300 mx-auto" />
                  <p className="text-xs font-semibold">Select a sourced project to view full diagnostics.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      ) : (
        /* Strategic Partner Network Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialPartners.map((partner) => (
            <div key={partner.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-3xs flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {/* Badge & Type */}
                <div className="flex justify-between items-center">
                  <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${partner.logoBg}`}>
                    {partner.type}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono font-semibold flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    {partner.focusRegion}
                  </span>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-serif font-bold text-slate-900 leading-snug">
                      {partner.name}
                    </h3>
                    {partner.website && (
                      <a 
                        href={partner.website} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        onClick={(e) => e.stopPropagation()}
                        className="text-sky-600 hover:text-sky-850 inline-flex items-center gap-0.5 text-[10px] font-mono font-bold hover:underline shrink-0 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-100"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                        <span>visit</span>
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-[11px] text-indigo-700 font-bold uppercase tracking-wider font-mono">
                    Role: {partner.role}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed font-medium border-t border-slate-100 pt-3">
                  {partner.description}
                </p>

                {/* Initiatives */}
                <div className="space-y-2 pt-1">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Active Initiatives</span>
                  <ul className="space-y-1.5">
                    {partner.initiatives.map((init, i) => (
                      <li key={i} className="text-xs text-slate-650 flex items-start gap-2">
                        <ChevronRight className="h-3.5 w-3.5 text-sky-700 shrink-0 mt-0.5" />
                        <span className="font-medium leading-normal">{init}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action summary badge */}
              <div className="bg-slate-50 border border-slate-100/60 p-3 rounded-2xl text-[10px] text-slate-500 font-mono font-semibold flex justify-between items-center">
                <span>IIX SOURCING ALIGNED</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
