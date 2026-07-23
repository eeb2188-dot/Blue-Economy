import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Compass, ShieldAlert, Sparkles, Map, Coins, AlertTriangle, ChevronDown, Trophy, Activity, Target, BookOpen } from 'lucide-react';
import { TabType } from './types';

// Component Imports
import LandingPage from './components/LandingPage';
import AboutProject from './components/AboutProject';
import SectoralBlueprint from './components/SectoralBlueprint';
import IndonesiaIndexMap from './components/IndonesiaIndexMap';
import BlueFinancing from './components/BlueFinancing';
import BlueBarriers from './components/BlueBarriers';
import IIXTeamAdvisory from './components/IIXTeamAdvisory';
import ResearchMethodology from './components/ResearchMethodology';
import PartnersPipeline from './components/PartnersPipeline';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('landing');
  const [insightsSubTab, setInsightsSubTab] = useState<'blueprint' | 'hub' | 'advisory' | 'partners'>('blueprint');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [researchDropdownOpen, setResearchDropdownOpen] = useState<boolean>(false);

  // States for map linking
  const [indexFramework, setIndexFramework] = useState<'mfbei' | 'ibei' | 'policy'>('policy');
  const [indexDimension, setIndexDimension] = useState<string>('coastal_village');
  const [indexSubdimCategory, setIndexSubdimCategory] = useState<any>('coastal_village');

  // Hardcoded session indicator based on user metadata
  const userEmail = "ebulla@iixfoundation.org";

  const handleTabChange = (tabId: TabType, subTabId?: 'blueprint' | 'hub' | 'advisory' | 'partners') => {
    if (tabId === 'blueprint') {
      setActiveTab('insights');
      setInsightsSubTab('blueprint');
    } else {
      setActiveTab(tabId);
      if (subTabId) {
        setInsightsSubTab(subTabId);
      }
    }
    setMobileMenuOpen(false);
    setResearchDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col antialiased md:border-8 md:border-white transition-all duration-300">
      {/* Top Editorial Accent Bar */}
      <div className="h-2 w-full bg-gradient-to-r from-sky-900 via-sky-600 to-sky-400"></div>

      {/* Main Header / Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex justify-between items-center h-22">
            
            {/* Logo & Branding */}
            <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => handleTabChange('landing')}>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg tracking-tight text-sky-950 leading-tight">
                  Indonesia Blue Economy
                </span>
                <span className="text-[10px] text-sky-700 font-sans font-semibold tracking-wider">
                  Summer Project for IIX Global
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {/* About the Project Tab */}
              <button
                id="nav-tab-about"
                onClick={() => handleTabChange('about')}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-all duration-150 ${
                  activeTab === 'about'
                    ? 'text-sky-700 bg-sky-50/80 border-b-2 border-sky-700 rounded-b-none'
                    : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50 border-b-2 border-transparent'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                About the Project
              </button>

              {/* Insights Tab */}
              <button
                id="nav-tab-insights"
                onClick={() => handleTabChange('insights')}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-all duration-150 ${
                  activeTab === 'insights'
                    ? 'text-sky-700 bg-sky-50/80 border-b-2 border-sky-700 rounded-b-none'
                    : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50 border-b-2 border-transparent'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                Insights (WIP)
              </button>

              {/* Research Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setResearchDropdownOpen(true)}
                onMouseLeave={() => setResearchDropdownOpen(false)}
              >
                <button
                  id="nav-tab-research"
                  onClick={() => setResearchDropdownOpen(!researchDropdownOpen)}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-all duration-150 ${
                    ['financing', 'barriers', 'indonesia-index', 'methodology'].includes(activeTab)
                      ? 'text-sky-700 bg-sky-50/80 border-b-2 border-sky-700 rounded-b-none'
                      : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50 border-b-2 border-transparent'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  Research
                  <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${researchDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {researchDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 mt-1 w-64 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50 overflow-hidden"
                    >
                      <button
                        onClick={() => handleTabChange('financing')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 transition-colors ${
                          activeTab === 'financing' ? 'text-sky-700 bg-sky-50/30 font-bold' : 'text-slate-600'
                        }`}
                      >
                        <Coins className="h-4 w-4 text-emerald-600" />
                        Blue Financing
                      </button>
                      <button
                        onClick={() => handleTabChange('barriers')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 transition-colors ${
                          activeTab === 'barriers' ? 'text-sky-700 bg-sky-50/30 font-bold' : 'text-slate-600'
                        }`}
                      >
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                        Blue Barriers
                      </button>
                      <button
                        onClick={() => handleTabChange('indonesia-index')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 transition-colors ${
                          activeTab === 'indonesia-index' ? 'text-sky-700 bg-sky-50/30 font-bold' : 'text-slate-600'
                        }`}
                      >
                        <Map className="h-4 w-4 text-indigo-600" />
                        Blue Economy Index (WIP)
                      </button>
                      <button
                        onClick={() => handleTabChange('methodology')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold hover:bg-slate-50 transition-colors ${
                          activeTab === 'methodology' ? 'text-sky-700 bg-sky-50/30 font-bold' : 'text-slate-600'
                        }`}
                      >
                        <BookOpen className="h-4 w-4 text-indigo-600" />
                        Research Methodology
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right-aligned Account Tag / Metadata details */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-sky-700 font-bold uppercase tracking-[0.15em] font-mono">Senior Apprentice</span>
                <span className="text-xs text-slate-700 font-medium font-sans">{userEmail}</span>
              </div>
              <div className="h-8 w-8 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center font-sans font-bold text-xs text-sky-900">
                EB
              </div>
              <button
                id="nav-tab-landing"
                onClick={() => handleTabChange('landing')}
                className={`flex items-center justify-center h-8 w-8 rounded-full transition-all duration-150 ${
                  activeTab === 'landing'
                    ? 'text-sky-700 bg-sky-100 border border-sky-200 shadow-sm'
                    : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50 border border-transparent'
                }`}
                title="Home Page"
              >
                <Globe className="h-4.5 w-4.5 shrink-0" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl hover:bg-slate-50 border border-slate-100 text-slate-700"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-100 bg-white shadow-inner"
            >
              <div className="px-4 py-4 space-y-2">
                {/* About the Project (Mobile) */}
                <button
                  id="mobile-nav-tab-about"
                  onClick={() => handleTabChange('about')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                    activeTab === 'about'
                      ? 'bg-sky-50 text-sky-800 border border-sky-100/50'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                  }`}
                >
                  <BookOpen className="h-5 w-5 shrink-0 text-sky-600" />
                  About the Project
                </button>

                {/* Insights (Mobile) */}
                <button
                  id="mobile-nav-tab-insights"
                  onClick={() => handleTabChange('insights')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-colors ${
                    activeTab === 'insights'
                      ? 'bg-sky-50 text-sky-800 border border-sky-100/50'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                  }`}
                >
                  <Sparkles className="h-5 w-5 shrink-0 text-sky-600" />
                  Insights (WIP)
                </button>

                {/* Research Divider/Label */}
                <div className="pt-3 pb-1 px-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Research Modules
                </div>

                {/* Research Nested List */}
                <div className="space-y-1.5 pl-3 border-l border-slate-100 ml-4">
                  <button
                    id="mobile-nav-tab-financing"
                    onClick={() => handleTabChange('financing')}
                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                      activeTab === 'financing'
                        ? 'bg-sky-50/80 text-sky-800 border border-sky-100/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Coins className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                    Blue Financing
                  </button>
                  <button
                    id="mobile-nav-tab-barriers"
                    onClick={() => handleTabChange('barriers')}
                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                      activeTab === 'barriers'
                        ? 'bg-sky-50/80 text-sky-800 border border-sky-100/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-amber-600" />
                    Blue Barriers
                  </button>
                  <button
                    id="mobile-nav-tab-indonesia-index"
                    onClick={() => handleTabChange('indonesia-index')}
                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                      activeTab === 'indonesia-index'
                        ? 'bg-sky-50/80 text-sky-800 border border-sky-100/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Map className="h-4.5 w-4.5 shrink-0 text-indigo-600" />
                    Blue Economy Index (WIP)
                  </button>
                  <button
                    id="mobile-nav-tab-methodology"
                    onClick={() => handleTabChange('methodology')}
                    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                      activeTab === 'methodology'
                        ? 'bg-sky-50/80 text-sky-800 border border-sky-100/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="h-4.5 w-4.5 shrink-0 text-indigo-600" />
                    Research Methodology
                  </button>
                </div>
                
                {/* Mobile Account Row */}
                <div className="border-t border-slate-50 pt-4 mt-2 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center font-bold text-xs text-sky-900">
                    EB
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-800 font-bold">{userEmail}</span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider">Senior Apprentice</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'landing' && <LandingPage setActiveTab={handleTabChange} />}
            {activeTab === 'about' && <AboutProject onNavigate={handleTabChange} />}
            {activeTab === 'financing' && <BlueFinancing />}
            {activeTab === 'barriers' && <BlueBarriers />}
            {activeTab === 'indonesia-index' && (
              <IndonesiaIndexMap
                initialFramework={indexFramework}
                initialDimension={indexDimension}
                initialSubdimCategory={indexSubdimCategory}
                onFrameworkChange={setIndexFramework}
                onDimensionChange={setIndexDimension}
                onSubdimCategoryChange={setIndexSubdimCategory}
              />
            )}
            {activeTab === 'methodology' && <ResearchMethodology />}
            {activeTab === 'insights' && (
              <div className="space-y-8 animate-fade-in">
                 {/* Horizontal Sub-Tab Menu */}
                <div className="flex flex-wrap border-b border-slate-200 gap-1">
                  <button
                    onClick={() => setInsightsSubTab('blueprint')}
                    className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                      insightsSubTab === 'blueprint'
                        ? 'border-sky-800 text-sky-800 font-extrabold'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5 text-sky-600" />
                    <span>Sectoral Blueprints</span>
                  </button>
                  <button
                    onClick={() => setInsightsSubTab('hub')}
                    className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                      insightsSubTab === 'hub'
                        ? 'border-sky-800 text-sky-800 font-extrabold'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Insights & Intelligence Hub
                  </button>
                  <button
                    onClick={() => setInsightsSubTab('partners')}
                    className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                      insightsSubTab === 'partners'
                        ? 'border-sky-800 text-sky-800 font-extrabold'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span>Partners & Pipeline</span>
                    <span className="bg-sky-100 text-sky-800 text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                      NEW
                    </span>
                  </button>
                  <button
                    onClick={() => setInsightsSubTab('advisory')}
                    className={`px-5 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                      insightsSubTab === 'advisory'
                        ? 'border-sky-800 text-sky-800 font-extrabold'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    IIX Indonesia Playbook
                  </button>
                </div>

                {insightsSubTab === 'blueprint' && <SectoralBlueprint />}
                {insightsSubTab === 'partners' && <PartnersPipeline />}
                {insightsSubTab === 'advisory' && (
                  <IIXTeamAdvisory
                    onNavigate={(params) => {
                      if (params.framework) {
                        setIndexFramework(params.framework);
                      }
                      if (params.dimension) {
                        setIndexDimension(params.dimension);
                      }
                      if (params.subdimCategory) {
                        setIndexSubdimCategory(params.subdimCategory as any);
                      }
                      handleTabChange(params.tab, params.subTab);
                    }}
                  />
                )}
                {insightsSubTab === 'hub' && (
                  <div className="space-y-8 animate-fade-in">
                    {/* Editorial Header */}
                    <div className="border-b border-slate-200 pb-5">
                      <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-sky-800 uppercase block mb-2">
                        Analytical Dashboard
                      </span>
                      <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight md:text-4xl">
                        Insights & Intelligence Hub
                      </h1>
                      <p className="text-xs md:text-sm text-slate-500 max-w-3xl leading-relaxed mt-2">
                        Strategic advisory metrics and macro indicators representing gender-inclusive resilience pathways across coastal sectors.
                      </p>
                    </div>

                    {/* Under Construction Notice Card */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-12 md:p-20 flex flex-col items-center justify-center text-center space-y-5 max-w-2xl mx-auto shadow-3xs">
                      <div className="p-4 bg-sky-50 text-sky-850 rounded-full">
                        <Sparkles className="h-7 w-7 text-sky-700 animate-pulse" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-serif font-bold text-slate-900">
                          Insights Hub Under Construction
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                          We are actively compiling provincial data feeds, policy tracking indices, and gender-lens resilience metrics for coastal and marine sub-sectors. This analytical module is currently under development and will be available in a future release.
                        </p>
                      </div>
                      <div className="pt-2">
                        <span className="inline-block text-[10px] font-mono font-extrabold uppercase tracking-widest px-3.5 py-1.5 bg-sky-50 border border-sky-100 text-sky-850 rounded-full">
                          Coming Soon (WIP)
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Aesthetic Footer with Bottom Subtle Blue Gradient Accent */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-serif font-semibold text-base tracking-tight text-white">Indonesia Blue Economy Project</span>
              </div>
            </div>
            
            <div className="md:col-span-6 flex flex-wrap md:justify-end gap-x-8 gap-y-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <button onClick={() => handleTabChange('landing')} className="hover:text-white transition-colors cursor-pointer">Home</button>
              <button onClick={() => handleTabChange('about')} className="hover:text-white transition-colors cursor-pointer">About the Project</button>
              <button onClick={() => handleTabChange('insights')} className="hover:text-white transition-colors cursor-pointer">Insights (WIP)</button>
              <button onClick={() => handleTabChange('financing')} className="hover:text-white transition-colors cursor-pointer">Blue Financing</button>
              <button onClick={() => handleTabChange('barriers')} className="hover:text-white transition-colors cursor-pointer">Blue Barriers</button>
              <button onClick={() => handleTabChange('indonesia-index')} className="hover:text-white transition-colors cursor-pointer">Blue Economy Index (WIP)</button>
            </div>
          </div>
        </div>
        <div className="h-2 w-full bg-gradient-to-r from-sky-900 via-sky-600 to-sky-400 mt-8"></div>
      </footer>
    </div>
  );
}
