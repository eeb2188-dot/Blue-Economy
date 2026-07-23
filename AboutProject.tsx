import { motion } from 'motion/react';
import { 
  User, 
  Target, 
  Compass, 
  Coins, 
  AlertTriangle, 
  Sparkles, 
  Users, 
  Briefcase, 
  Globe, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  LineChart, 
  Award, 
  ShieldCheck,
  Building
} from 'lucide-react';
import { TabType } from '../types';

interface AboutProjectProps {
  onNavigate: (tabId: TabType, subTabId?: 'hub' | 'advisory' | 'partners') => void;
}

export default function AboutProject({ onNavigate }: AboutProjectProps) {
  // Sourced companies in current data
  const sourcedCompanies = [
    { name: 'YKAN Seaweed Cooperatives', sector: 'Seaweed Aquaculture', location: 'Nusa Tenggara Timur' },
    { name: 'KKP Blue Carbon Silvofishery', sector: 'Aquaculture / Mangroves', location: 'Berau, East Kalimantan' },
    { name: 'Rare Indonesia Ecotourism MPA', sector: 'Marine Tourism / MPA', location: 'Raja Ampat, West Papua' },
    { name: 'Fishlog Digital Cold Chain Hub', sector: 'Fisheries / Cold Logistics', location: 'Bitung, North Sulawesi' },
    { name: 'Sambung Asa Seaweed Women\'s Coop', sector: 'Seaweed Aquaculture', location: 'Nusa Tenggara Timur' },
    { 
      name: 'Aquarev Smart Feed-Tech', 
      sector: 'Aquaculture Tech', 
      location: 'Surabaya, East Java',
      isEngaged: true,
      engagementDetails: 'IP Client ($1.0M Debt & Equity) • PA Signed'
    },
    { 
      name: 'Chen Woo Fair-Trade Tuna', 
      sector: 'Small-Scale Fisheries', 
      location: 'Ambon, Maluku',
      isEngaged: true,
      engagementDetails: 'IP Client ($1.0M Equity) • EA Signed'
    },
    { name: 'Crustea Aerator IoT System', sector: 'Aquaculture Tech', location: 'Sidoarjo, East Java' },
    { name: 'Aruna Artisanal Fisher Network', sector: 'Small-Scale Fisheries', location: 'National / Digital Hubs' },
  ];

  const totalTarget = 20;
  const currentCount = sourcedCompanies.length;
  const percentage = Math.round((currentCount / totalTarget) * 100);

  return (
    <div className="space-y-12 pb-16 max-w-5xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-sky-800 uppercase block mb-2">
          Strategic Framework & Internship Goals
        </span>
        <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight md:text-4xl">
          About the Project
        </h1>
        <p className="text-sm text-slate-500 max-w-3xl leading-relaxed mt-2 font-medium">
          A dedicated space outlining the strategic rationale, regional focus, and key milestones driving our research on Indonesia's gender-inclusive blue economy.
        </p>
      </div>

      {/* Summer Internship Background Hero */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 border-4 border-slate-950 relative overflow-hidden shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent"></div>
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-sky-950 text-sky-400 px-3 py-1 rounded-full border border-sky-800">
              IIX Summer Internship Focus
            </span>
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-emerald-950 text-emerald-400 px-3 py-1 rounded-full border border-emerald-800">
              Orange Climate Fund Alignment
            </span>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-serif text-white font-light leading-snug">
              Why Focus on the <span className="italic text-sky-400">Blue Economy</span> This Summer?
            </h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-4xl">
              As a summer intern for <span className="text-sky-400 italic font-medium">Impact Investment Exchange (IIX)</span> in 2026, my primary directive is to focus on the <strong>Blue Economy</strong>. This is highly strategic: the first round of the <span className="text-sky-400 italic font-medium">Orange Climate Fund (OCF)</span> will be directly directed at island-based nations—specifically <span className="text-sky-400 italic font-medium">Vietnam, Indonesia, the Philippines, and the Pacific region</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800">
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase block">Core Priority Area</span>
              <p className="text-xs font-semibold text-white">Gender-Inclusive Blue Food & Livelihoods</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase block">Primary Geography</span>
              <p className="text-xs font-semibold text-white">Indonesia Coastal Ecosystems</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase block">Target MSME Industries</span>
              <p className="text-xs font-semibold text-white">Fisheries, Aquaculture & Marine Tourism</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Pillars Section (Livelihood Focus) */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase text-sky-800 tracking-[0.2em] bg-sky-100 px-2.5 py-0.5 rounded-full inline-block">
            Target Coastal Sectors
          </span>
          <h2 className="text-xl md:text-2xl font-serif text-slate-900 tracking-tight">
            Impact Areas: Supporting Women in Coastal Industries
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
            Women represent a critical, yet frequently informal, pillar of coastal value chains. This project delivers strategic background to our Indonesian team across the three industries where gender-lens capital has the highest adaptive leverage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-10 w-10 bg-sky-50 text-sky-700 rounded-xl flex items-center justify-center font-bold">
                🎣
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-sm">Small-Scale Fisheries</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Empowering women-led fish processing, post-harvest drying, and direct-to-consumer value chain integration to reduce waste and secure stable floor pricing.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>EST. ENGAGEMENT</span>
              <span className="text-sky-750">42% of Labor</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-10 w-10 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center font-bold">
                🌿
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-sm">Seaweed & Coastal Aquaculture</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Supporting women cooperatives in NTT and other coastal provinces to build solar-drying domes, optimize biosecurity, and install silvofisheries.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>EST. ENGAGEMENT</span>
              <span className="text-emerald-750">60%+ of Cooperatives</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-10 w-10 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center font-bold">
                🏝️
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-sm">Sustainable Ecotourism</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Fostering low-impact coastal tourism and marine protected area (MPA) micro-enterprises to create diverse income sources outside extractive fishing.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
              <span>EST. ENGAGEMENT</span>
              <span className="text-amber-750">50%+ of Businesses</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Research Maps & Core Pages */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase text-sky-800 tracking-[0.2em] bg-sky-100 px-2.5 py-0.5 rounded-full inline-block">
            Research Modules
          </span>
          <h2 className="text-xl md:text-2xl font-serif text-slate-900 tracking-tight">
            Comprehensive Coastal Research Directory
          </h2>
          <p className="text-xs text-slate-500 max-w-3xl leading-relaxed">
            Triangulating our core structural findings into interactive pages. Jump directly to any module to explore detailed data, policies, and structures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Sectoral Blueprint */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 hover:border-slate-300 shadow-3xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-sky-50 text-sky-600 rounded-lg">
                  <Compass className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-serif font-bold text-slate-800 text-sm">Sectoral Blueprint</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Mapping the comprehensive landscape, monetary flows, localized provincial hotspots, and women's labor engagement pathways across our target sectors.
              </p>
            </div>
            <button
              onClick={() => onNavigate('blueprint')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-850 hover:underline cursor-pointer pt-3 border-t border-slate-100 w-full justify-between"
            >
              <span>Explore Sectoral Blueprint</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          {/* Card 2: Blue Financing */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 hover:border-slate-300 shadow-3xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Coins className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-serif font-bold text-slate-800 text-sm">Blue Financing</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Understanding current financial flows: different loans, grant structures, informal traditional financing mechanisms, and how coastal upgrades are funded.
              </p>
            </div>
            <button
              onClick={() => onNavigate('financing')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-850 hover:underline cursor-pointer pt-3 border-t border-slate-100 w-full justify-between"
            >
              <span>Explore Blue Financing</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          {/* Card 3: Blue Barriers */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 hover:border-slate-300 shadow-3xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
                  <AlertTriangle className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-serif font-bold text-slate-800 text-sm">Blue Barriers</h3>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Deep-dive into the severe structural, institutional, physical climate, and digital infrastructure barriers MSMEs face in accessing target capital.
              </p>
            </div>
            <button
              onClick={() => onNavigate('barriers')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-850 hover:underline cursor-pointer pt-3 border-t border-slate-100 w-full justify-between"
            >
              <span>Explore Blue Barriers</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Primary Deliverables & Sourcing Goals */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Card: Core Goals & Insights Synthesis */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-3xs">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-indigo-700 uppercase tracking-widest block">Operational Deliverable 01</span>
            <h3 className="text-lg font-serif font-bold text-slate-900">Research Translation & Playbook</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The core strategic objective of this research is to synthesize findings directly into operational metrics for our team, helping structure impact criteria and draft models.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-1 bg-indigo-50 rounded-md mt-0.5 shrink-0 text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-800 block">Create the Insights Hub</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Synthesize the physical and economic findings into active, actionable policy recommendations and interactive analytical guides.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1 bg-indigo-50 rounded-md mt-0.5 shrink-0 text-indigo-700">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-800 block">Blue MSME Evaluation Playbook</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Translate academic, government, and NGO research into a robust, practical playbook that can be repeatedly used to score gender inclusion, climate adaptation readiness, and operational risks.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('insights', 'hub')}
            className="inline-flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-150 text-indigo-850 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <span>View Insights Hub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Right Card: Relationship Sourcing & Ecosystem Mapping */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-3xs">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-widest block">Operational Deliverable 02</span>
            <h3 className="text-lg font-serif font-bold text-slate-900">Ecosystem & Partnership Architecture</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            We are actively mapping and building durable relationships across multiple tiers of the capital stack to establish a functional ecosystem for blue investments.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-1 bg-emerald-50 rounded-md mt-0.5 shrink-0 text-emerald-700">
                <Layers className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-800 block">Sourcing and Pipeline Alignment</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Identifying on-the-ground project coordinators, tech leaders, and community hubs to route high-quality direct opportunities into our active deal radar.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1 bg-emerald-50 rounded-md mt-0.5 shrink-0 text-emerald-700">
                <Coins className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-800 block">First-Loss & Grantor Engagement</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Mapping potential sovereign and development grantors to provide blended, first-loss risk-mitigating buffer capital, making commercial lending feasible.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1 bg-emerald-50 rounded-md mt-0.5 shrink-0 text-emerald-700">
                <Users className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-800 block">Capability Building & Technical Assistance (TA)</span>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Identifying potential grantees and specialized technical assistance conductors who can train coastal cooperatives and build financial compliance.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('insights', 'partners')}
            className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-150 text-emerald-850 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            <span>Explore Partner Pipeline</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

      </section>

      {/* Sourcing Targets Tracker ("The Blue 20") */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6 shadow-3xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-sky-850 uppercase tracking-widest block">Strategic Sourcing Campaign</span>
            <h2 className="text-xl font-serif font-bold text-slate-900">
              The "Blue 20" Company Target
            </h2>
            <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
              Our core objective requires discovering and building active profiles for <strong>at least 20 blue economy companies in Indonesia</strong> that are suitable prospects for IIX's impact corridors.
            </p>
          </div>

          {/* Styled progress display as interactive link to pipeline builder */}
          <button 
            onClick={() => onNavigate('insights', 'partners')}
            className="flex items-center gap-4 bg-slate-50 border border-slate-150 hover:bg-sky-50/50 hover:border-sky-200 px-5 py-3 rounded-2xl shrink-0 text-left transition-all cursor-pointer group"
          >
            <div className="relative flex items-center justify-center">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle cx="24" cy="24" r="20" stroke="#f1f5f9" strokeWidth="4" fill="transparent" />
                <circle cx="24" cy="24" r="20" stroke="#0284c7" strokeWidth="4" fill="transparent" 
                        strokeDasharray={125.6} strokeDashoffset={125.6 - (125.6 * percentage) / 100} />
              </svg>
              <span className="absolute text-[10px] font-mono font-extrabold text-sky-800">{percentage}%</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[8px] font-mono text-slate-400 font-extrabold block uppercase tracking-wider group-hover:text-sky-600 transition-colors">Identified Prospects</span>
              <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <span>{currentCount} / {totalTarget} Verified</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-500 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
            </div>
          </button>
        </div>

        {/* Prospect candidates grid */}
        <div className="space-y-3 pt-2">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            Select Active Sourced Prospect Profiles ({currentCount} Identified)
          </span>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sourcedCompanies.map((comp, idx) => {
              const isEngaged = 'isEngaged' in comp && comp.isEngaged;
              const engagementDetails = 'engagementDetails' in comp ? (comp.engagementDetails as string) : '';
              return (
                <div 
                  key={idx} 
                  className={`border rounded-xl p-3.5 space-y-2 transition-colors cursor-pointer flex flex-col justify-between ${
                    isEngaged 
                      ? 'bg-sky-50/40 border-sky-200 hover:bg-sky-50/70 shadow-3xs' 
                      : 'bg-slate-50 border-slate-150 hover:bg-slate-100/70'
                  }`}
                  onClick={() => onNavigate('insights', 'partners')}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`h-1.5 w-1.5 rounded-full shrink-0 ${isEngaged ? 'bg-sky-500' : 'bg-emerald-500'}`}></div>
                        <span className="text-xs font-bold text-slate-800">{comp.name}</span>
                      </div>
                      {isEngaged && (
                        <span className="text-[8px] font-mono font-extrabold uppercase bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded shrink-0">
                          Engaged
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">Sector: {comp.sector}</p>
                    {isEngaged && (
                      <p className="text-[9px] font-mono font-semibold text-sky-700 bg-sky-100/40 p-1.5 rounded border border-sky-100/20">
                        {engagementDetails}
                      </p>
                    )}
                  </div>
                  <div className="pt-2 border-t border-slate-200/50 flex items-center justify-between text-[9px] font-mono text-slate-400">
                    <span>LOCATION</span>
                    <span className="font-bold text-slate-600 uppercase">{comp.location}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
