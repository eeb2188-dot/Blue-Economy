import { motion } from 'motion/react';
import { Anchor, Info, HeartHandshake, Wheat, Users, Briefcase, Globe, Waves } from 'lucide-react';
import { TabType } from '../types';

interface LandingPageProps {
  setActiveTab: (tab: TabType) => void;
}

export default function LandingPage({ setActiveTab }: LandingPageProps) {
  return (
    <div className="space-y-12">
      {/* Hero Header with subtle gradient */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 md:p-14 text-white border-4 border-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent"></div>
        <div className="absolute -bottom-10 -right-10 opacity-10">
          <Anchor className="h-96 w-96 text-sky-300 animate-wave" />
        </div>
        
        <div className="relative z-10 max-w-4xl space-y-6">
          <span className="inline-block px-3 py-1 bg-sky-950 text-sky-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-sky-800">
            IIX SUMMER RESEARCH IN FOCUS
          </span>
          
          <h1 className="font-serif text-4xl font-light tracking-tight md:text-5xl lg:text-6xl text-white leading-[1.15]">
            <span className="italic text-sky-400 font-serif">Insights</span> for Indonesia's gender-inclusive <span className="italic text-sky-400 font-serif">blue economy</span>.
          </h1>
          
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl font-sans font-light">
            An innovative, data-driven analytical model mapping intersectional climate vulnerabilities, empowering women-led coastal MSMEs, and guiding Orange Climate Fund allocation.
          </p>
          


        </div>
      </section>

      {/* Project Acknowledgment Section */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase text-sky-800 tracking-[0.2em] bg-sky-100 px-2.5 py-0.5 rounded-full">
            Project Goal
          </span>
        </div>
        <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-sans">
          This project aims to provide a comprehensive framework for evaluating both the climate and transition risks facing Indonesia's blue economy, and to identify adaptation and resilience pathways through which micro, small, and medium enterprises (MSMEs) in fisheries, coastal tourism, and related industries can strengthen their climate readiness and become more attractive to impact-oriented investors.
        </p>
        <div className="pt-2 flex flex-wrap gap-4 items-center">
          <button
            onClick={() => setActiveTab('about')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-850 hover:text-sky-950 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3.5 py-2 rounded-xl transition-all cursor-pointer group"
          >
            <span>Learn More About the Project & Internship Goals</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </button>
          <button
            onClick={() => setActiveTab('blueprint')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-sky-800 transition-colors cursor-pointer group"
          >
            <span>Explore Sectoral Blueprint</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </button>
        </div>
      </section>

      {/* The Context Section */}
      <section className="space-y-8 pt-2">
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase text-sky-800 tracking-[0.2em] bg-sky-100 px-2.5 py-0.5 rounded-full">
            The Context
          </span>
          <h2 className="text-2xl md:text-3xl font-serif text-slate-900 tracking-tight leading-snug">
            Indonesia's Blue Horizon: Potential, Vulnerabilities & Intersectional Risk
          </h2>
        </div>

        {/* What is the Blue Economy? */}
        <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100/80 rounded-2xl p-6 shadow-3xs space-y-2">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-sky-900 font-mono">What is the Blue Economy?</h3>
          <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-sans font-medium">
            The blue economy comprises economic activities that sustainable utilize, conserve, and regenerate ocean and coastal ecosystems. It seeks to balance sustainable livelihood generation, post-harvest efficiency, and community-led restoration with structural climate adaptation pathways.
          </p>
        </div>

        {/* Indonesia Coastal Stats & Sectors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Coastal Stats & Potential */}
          <div className="lg:col-span-7 bg-amber-50/40 border border-amber-100 rounded-3xl p-6 md:p-8 space-y-6">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-widest block">Opportunities & Scale</span>
              <h3 className="text-lg font-serif font-bold text-slate-900">The Potential of Indonesia's Coastal Communities</h3>
            </div>

            {/* Metrics List/Grid from Screenshot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-0.5">
                <div className="text-2xl font-serif font-bold text-slate-900">17,000+</div>
                <div className="text-xs text-slate-600 font-sans font-bold">Islands</div>
                <p className="text-slate-500 text-[11px] leading-snug">6th country with the most islands in the world.</p>
              </div>

              <div className="space-y-0.5">
                <div className="text-2xl font-serif font-bold text-slate-900">99,093 km</div>
                <div className="text-xs text-slate-600 font-sans font-bold">Of Coastline</div>
                <p className="text-slate-500 text-[11px] leading-snug">Within top 5 countries with the longest coastline worldwide.</p>
              </div>

              <div className="space-y-0.5">
                <div className="text-2xl font-serif font-bold text-slate-900">12,968</div>
                <div className="text-xs text-slate-600 font-sans font-bold">Coastal Villages</div>
                <p className="text-slate-500 text-[11px] leading-snug">Representing 15.4% of all Indonesian villages.</p>
              </div>

              <div className="space-y-0.5">
                <div className="text-2xl font-serif font-bold text-slate-900">22%</div>
                <div className="text-xs text-slate-600 font-sans font-bold">Population in Coastal Zones</div>
                <p className="text-slate-500 text-[11px] leading-snug">Living in immediate proximity to marine ecosystems.</p>
              </div>

              <div className="space-y-0.5 border-t border-amber-200/50 pt-3 sm:col-span-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-serif font-bold text-slate-900">USD 1.3 Trillion / year</span>
                  <span className="text-[9.5px] font-mono font-bold text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded">Potential</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug mt-1 font-medium">
                  Total economic value and potential in marine & fisheries (blue economy).
                </p>
              </div>

              {/* GDP Growth Comparison Module */}
              <div className="space-y-2 border-t border-amber-200/50 pt-4 sm:col-span-2">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs font-mono font-bold text-amber-800 uppercase tracking-wider">GDP Growth Comparison</span>
                  <span className="text-[9.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Indonesia Emas Vision</span>
                </div>
                <div className="grid grid-cols-2 gap-4 bg-amber-100/20 p-3.5 rounded-xl border border-amber-200/40">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">2022 Baseline</span>
                    <span className="text-xl md:text-2xl font-serif font-bold text-slate-500">7.9% of GDP</span>
                  </div>
                  <div className="space-y-1 border-l border-amber-200/60 pl-4">
                    <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider block">Vision 2045 Target</span>
                    <span className="text-xl md:text-2xl font-serif font-bold text-emerald-700">15.0% of GDP</span>
                  </div>
                </div>
                <p className="text-[10.5px] text-slate-550 leading-relaxed font-medium">
                  Comparative data module contrasting the 2022 Baseline contribution against the targeted 15.0% of GDP contribution from the blue economy by 2045.
                </p>
              </div>
            </div>

            {/* Sectors breakdown with IIX Insights Focus */}
            <div className="border-t border-amber-200/50 pt-5 space-y-4">
              <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-wider block">Sector Landscape</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800">Current Sectors</h4>
                  <p className="text-slate-500 leading-relaxed font-medium text-[11px]">
                    Traditional capture fisheries, brackish-water pond aquaculture (shrimp & milkfish), marine vessel transport, and coastal tourism.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800">Emerging Sectors</h4>
                  <p className="text-slate-500 leading-relaxed font-medium text-[11px]">
                    Industrial seaweed processing (food/bioplastics), regenerative mariculture, blue carbon offsetting, and marine biotechnology.
                  </p>
                </div>
              </div>
              
              <div className="bg-amber-100/30 border border-amber-200/50 p-3.5 rounded-2xl text-[11px] text-slate-700 leading-relaxed font-medium shadow-3xs">
                <span className="text-[9px] font-mono font-bold text-amber-800 uppercase tracking-wider block mb-1">IIX Insights Focus</span>
                Our framework and diagnostics specifically focus on <strong className="text-slate-850 font-bold">fisheries, aquaculture, blue food, and ecotourism</strong> because these specific sub-sectors hold the highest concentrations of female employment and local micro, small, and medium enterprise (MSME) density.
              </div>
            </div>
          </div>

          {/* Right Column: Vulnerability, Inequalities & Risks */}
          <div className="lg:col-span-5 bg-emerald-950 text-emerald-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between border-4 border-emerald-900 shadow-xl">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">Structural Barriers</span>
                <h3 className="text-lg font-serif font-bold text-white">Vulnerability & Inequality</h3>
              </div>

              {/* SDG Alignment Badges */}
              <div className="space-y-2 bg-emerald-900/30 p-4 rounded-2xl border border-emerald-800/50">
                <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-2">Sustainable Development Goal Alignment</span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-1.5 p-2 bg-red-950/80 border border-red-900/60 rounded-xl text-[10px] text-red-100/90 hover:bg-red-900/20 transition-all">
                    <HeartHandshake className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    <span className="font-bold">SDG 1: No Poverty</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-amber-950/80 border border-amber-900/60 rounded-xl text-[10px] text-amber-100/90 hover:bg-amber-900/20 transition-all">
                    <Wheat className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    <span className="font-bold">SDG 2: Zero Hunger</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-rose-950/80 border border-rose-900/60 rounded-xl text-[10px] text-rose-100/90 hover:bg-rose-900/20 transition-all">
                    <Users className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                    <span className="font-bold">SDG 5: Gender Equality</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-slate-900/80 border border-slate-800/60 rounded-xl text-[10px] text-slate-100/90 hover:bg-slate-800/20 transition-all">
                    <Briefcase className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="font-bold">SDG 8: Decent Work</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-teal-950/80 border border-teal-900/60 rounded-xl text-[10px] text-teal-100/90 hover:bg-teal-900/20 transition-all">
                    <Globe className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                    <span className="font-bold">SDG 13: Climate Action</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-sky-950/80 border border-sky-900/60 rounded-xl text-[10px] text-sky-100/90 hover:bg-sky-900/20 transition-all">
                    <Waves className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    <span className="font-bold">SDG 14: Life Below Water</span>
                  </div>
                </div>
              </div>

              {/* Specific lists and details from the slide */}
              <div className="space-y-3.5 text-xs font-medium leading-relaxed">
                <div className="p-3 bg-emerald-900/45 border border-emerald-800/80 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold text-amber-300 uppercase tracking-wider block">Poverty Gap</span>
                  <p className="text-emerald-100/90 text-[11px]">
                    <strong className="text-white font-semibold">1.3 million</strong> Indonesian coastal residents live below the poverty line.
                  </p>
                </div>

                <div className="p-3 bg-emerald-900/45 border border-emerald-800/80 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold text-sky-300 uppercase tracking-wider block">High Dependency & Low GDP</span>
                  <p className="text-emerald-100/90 text-[11px]">
                    Around <strong className="text-white font-semibold">90%</strong> of coastal communities depend on fisheries for their livelihoods, yet the sector's GDP contribution over the past five years has been low, at only about <strong className="text-white font-semibold">2.5%</strong>.
                  </p>
                </div>

                <div className="p-3 bg-emerald-900/45 border border-emerald-800/80 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold text-rose-400 uppercase tracking-wider block">Environmental & Climate Threats</span>
                  <p className="text-emerald-100/90 text-[11px]">
                    Coastal areas face rising sea levels, severe marine degradation, and unmanaged resource exploitation, threatening smallholders.
                  </p>
                </div>

                <div className="p-3 bg-emerald-900/45 border border-emerald-800/80 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold text-indigo-300 uppercase tracking-wider block">Social & Gender Inequalities</span>
                  <p className="text-emerald-100/90 text-[11px]">
                    Intersectional gaps exist in coastal finance access; female-led post-harvest activities face severe capital, land collateral, and formal training bottlenecks.
                  </p>
                </div>
              </div>
            </div>

            {/* Note / Source Footnote */}
            <div className="pt-5 border-t border-emerald-900/80 text-[10px] text-emerald-400/80 italic font-serif flex items-center justify-between">
              <span>Source: BPS Indonesia & Climate Policy Initiative Research</span>
            </div>
          </div>

        </div>
      </section>




    </div>
  );
}
