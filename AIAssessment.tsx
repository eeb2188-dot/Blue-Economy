import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, FileText, Download, AlertCircle, RefreshCw, ChevronRight, HelpCircle, ShieldAlert, Navigation, CheckSquare, Square, Award, TrendingUp, Info } from 'lucide-react';

interface QuestionItem {
  criterion: string;
  question: string;
  contextualTip: string;
}

interface ReportData {
  evaluationQuestions: QuestionItem[];
  strategicOutlook: string;
  blueprint: string;
  climateRisks: string;
  transitionRisks: string;
  summary: string;
  enterpriseScore: number;
}

export default function AIAssessment() {
  const [location, setLocation] = useState('');
  const [industryType, setIndustryType] = useState('');
  const [currentMitigation, setCurrentMitigation] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ReportData | null>(null);
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'outlook' | 'blueprint' | 'climate' | 'transition'>('diagnostic');
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, boolean>>({});

  // Presets for quick generation and testing
  const presets = [
    {
      label: 'Takalar Seaweed',
      location: 'Takalar, South Sulawesi',
      industryType: 'Seaweed Cultivation & Solar Drying',
      currentMitigation: 'Simple wooden drying racks on coastal sands, membership in local seaweed cooperative'
    },
    {
      label: 'Bunaken Ecotourism',
      location: 'Bunaken, North Sulawesi',
      industryType: 'Ecotourism & Local Marine Guiding',
      currentMitigation: 'Ecosystem-based conservation fees, community boat maintenance, localized waste containment'
    },
    {
      label: 'Lombok Mangrove Crab',
      location: 'Lombok, West Nusa Tenggara',
      industryType: 'Mangrove Aquaculture & Crab Fattening',
      currentMitigation: 'Replanting local mangrove seedlings, solar water aeration tests'
    }
  ];

  const loadingMessages = [
    'Initializing Blue Economy AI Assessment Engine...',
    'Synthesizing regional hazard statistics for your custom location...',
    'Generating targeted diagnostic questions for IIX Values and last-mile metrics...',
    'Mapping value-chain structural vulnerabilities and gender alignment barriers...',
    'Running multi-decadal IPCC scenario simulations...',
    'Compiling customized upskilling advisory profiles and investment readiness indicators...'
  ];

  // Rotate loading messages
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const applyPreset = (preset: typeof presets[0]) => {
    setLocation(preset.location);
    setIndustryType(preset.industryType);
    setCurrentMitigation(preset.currentMitigation);
    setError(null);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !industryType.trim()) {
      setError('Please provide both Location and Industry Type.');
      return;
    }

    setLoading(true);
    setLoadingStep(0);
    setError(null);
    setReport(null);
    setAnsweredQuestions({});

    try {
      const response = await fetch('/api/generate-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location,
          industryType,
          currentMitigation
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate assessment. Please try again.');
      }

      setReport(data);
      setActiveTab('diagnostic');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred while compiling the evaluation.');
    } finally {
      setLoading(false);
    }
  };

  const toggleQuestionAnswered = (index: number) => {
    setAnsweredQuestions((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const totalAnsweredCount = Object.values(answeredQuestions).filter(Boolean).length;
  const progressPercent = report?.evaluationQuestions?.length 
    ? Math.round((totalAnsweredCount / report.evaluationQuestions.length) * 100) 
    : 0;

  // Helper to parse bolding & basic lists from markdown-like responses safely
  const parseMarkdownToReact = (md: string) => {
    if (!md) return null;
    return md.split('\n').map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-xs font-bold text-slate-950 mt-4 mb-2 uppercase tracking-wider">{line.replace('### ', '')}</h4>;
      }
      if (line.startsWith('## ')) {
        return <h3 key={idx} className="text-sm font-bold text-slate-900 mt-5 mb-2 pb-1 border-b border-slate-100">{line.replace('## ', '')}</h3>;
      }
      if (line.startsWith('# ')) {
        return <h2 key={idx} className="text-base font-serif font-bold text-slate-900 mt-6 mb-3">{line.replace('# ', '')}</h2>;
      }
      // Bullet lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const text = line.trim().substring(2);
        return (
          <li key={idx} className="ml-5 list-disc text-xs text-slate-600 leading-relaxed my-1">
            {renderInlineBold(text)}
          </li>
        );
      }
      // Numbered lists
      const numberedMatch = line.trim().match(/^(\d+)\.\s(.*)/);
      if (numberedMatch) {
        const num = numberedMatch[1];
        const text = numberedMatch[2];
        return (
          <li key={idx} className="ml-5 list-decimal text-xs text-slate-600 leading-relaxed my-1">
            {renderInlineBold(text)}
          </li>
        );
      }
      // Empty spaces
      if (line.trim() === '') {
        return <div key={idx} className="h-1.5" />;
      }
      return (
        <p key={idx} className="text-xs text-slate-600 leading-relaxed my-1.5">
          {renderInlineBold(line)}
        </p>
      );
    });
  };

  const renderInlineBold = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold text-slate-900">{part}</strong> : part);
  };

  // Triggers markdown download of the report
  const downloadReport = () => {
    if (!report) return;

    const markdownText = `# INDONESIA BLUE ECONOMY - SME DIAGNOSTIC EVALUATION REPORT
Generated on: ${new Date().toLocaleDateString()}
Location: ${location}
Industry Type: ${industryType}
Current Climate Mitigation: ${currentMitigation || 'None specified'}

========================================================================
EXECUTIVE RISK SUMMARY
========================================================================
Estimated Investment Readiness / Climate Resilience Score: ${report.enterpriseScore}/100

${report.summary}

========================================================================
1. TARGETED SME DIAGNOSTIC QUESTIONS & EVALUATION METRICS
========================================================================
These customized diagnostic questions are generated to assess the current state of the SME from a Blue Economy and IIX Values lens.

${report.evaluationQuestions.map((q, i) => `
CRITERION ${i + 1}: ${q.criterion}
QUESTION: ${q.question}
UPSKILLING ACTION / CONTEXTUAL ADVICE:
${q.contextualTip}
------------------------------------------------------------------------`).join('\n')}

========================================================================
2. STRATEGIC OUTLOOK & IMPACT INVESTMENT ALIGNMENT
========================================================================
${report.strategicOutlook}

========================================================================
3. SECTORAL VALUE CHAIN BLUEPRINT
========================================================================
${report.blueprint}

========================================================================
4. PHYSICAL CLIMATE RISK EXPOSURE
========================================================================
${report.climateRisks}

========================================================================
5. TRANSITIONAL RISK ASSESSMENT
========================================================================
${report.transitionRisks}

========================================================================
Disclaimer: This analysis is generated by the Indonesia Blue Economy Climate Risk Framework AI engine based on environmental models and industry-wide statistics. All investment decisions should be verified independently.
`;

    const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${industryType.toLowerCase().replace(/[^a-z0-9]/g, '_')}_blue_assessment.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8" id="ai-assessment-root">
      {/* Title Header */}
      <div className="bg-sky-50/40 rounded-3xl p-6 md:p-8 border border-sky-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase text-sky-800 tracking-[0.2em] bg-sky-100 px-2.5 py-0.5 rounded-full">Evaluate</span>
            <span className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
              <Sparkles className="h-3 w-3 text-sky-600 animate-pulse" /> POWERED BY GEMINI 3.5
            </span>
          </div>
          <h2 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">AI Assessment & SME Upskilling Tool</h2>
          <p className="text-xs text-slate-600 max-w-xl">
            Leverage advanced GenAI to diagnostic-evaluate coastal enterprises. Generate customized questions, upskill your organization, and track progress using a dedicated blue economy and IIX Values lens.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Form Column */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <FileText className="h-4 w-4 text-sky-700" /> Assessment Criteria
              </h3>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">Apply SME Presets:</span>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => applyPreset(preset)}
                    className="text-[10px] font-medium bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-600 hover:text-sky-800 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4 pt-1">
              {/* Location Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Location (Indonesian Region) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Takalar, South Sulawesi"
                    className="w-full text-xs text-slate-800 bg-slate-50 rounded-xl border border-slate-200 focus:border-sky-500 focus:bg-white p-3 outline-hidden transition-all placeholder:text-slate-400"
                    required
                  />
                  <Navigation className="absolute right-3.5 top-3.5 h-4 w-4 text-slate-400 rotate-45" />
                </div>
                <span className="text-[9px] text-slate-400 block">Where is the SME operating? Critical for coastal and physical risk overlays.</span>
              </div>

              {/* Industry Type Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  SME Industry / Coastal Activity <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={industryType}
                  onChange={(e) => setIndustryType(e.target.value)}
                  placeholder="e.g. Seaweed Cultivation & Solar Drying"
                  className="w-full text-xs text-slate-800 bg-slate-50 rounded-xl border border-slate-200 focus:border-sky-500 focus:bg-white p-3 outline-hidden transition-all placeholder:text-slate-400"
                  required
                />
                <span className="text-[9px] text-slate-400 block">Enter the specific fisheries, aquaculture, or coastal tourism trade.</span>
              </div>

              {/* Current Mitigation Input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Existing Operations & Mitigation (Optional)
                </label>
                <textarea
                  value={currentMitigation}
                  onChange={(e) => setCurrentMitigation(e.target.value)}
                  placeholder="e.g. Elevated wood drying racks, traditional community agreements, seaweed processing, or none"
                  rows={3}
                  className="w-full text-xs text-slate-800 bg-slate-50 rounded-xl border border-slate-200 focus:border-sky-500 focus:bg-white p-3 outline-hidden transition-all resize-none placeholder:text-slate-400"
                />
                <span className="text-[9px] text-slate-400 block">Provide a description of existing business practices to refine evaluation diagnostic questions.</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-800 hover:bg-sky-700 disabled:bg-slate-300 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer shadow-md"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Analyzing SME Operations...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Evaluate SME & Upskill
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-slate-100 mt-6 flex gap-2.5 items-start">
            <Info className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
            <p className="text-[9px] text-slate-400 leading-normal">
              This interactive evaluator allows development practitioners or SMEs to audit progress against IIX Values metrics and download localized upskilling blueprints.
            </p>
          </div>
        </div>

        {/* Display / Results Column */}
        <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-200 flex flex-col justify-start">
          <AnimatePresence mode="wait">
            {/* 1. Normal State / No Report generated yet */}
            {!loading && !report && !error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
              >
                <div className="h-16 w-16 rounded-full bg-sky-100 flex items-center justify-center text-sky-800 border border-sky-200 shadow-xs">
                  <Sparkles className="h-8 w-8 animate-pulse" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-serif font-semibold text-slate-800 text-sm">Awaiting SME Assessment Request</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Select a preset or enter the enterprise details on the left to activate the diagnostics questions and custom strategic upskilling report.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 2. Loading State */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-16 space-y-6"
              >
                <div className="relative flex items-center justify-center">
                  <div className="h-16 w-16 rounded-full border-4 border-sky-100 border-t-sky-800 animate-spin" />
                  <Sparkles className="absolute h-6 w-6 text-sky-800 animate-pulse" />
                </div>
                <div className="space-y-2.5 max-w-md">
                  <span className="text-[9px] font-mono font-bold uppercase text-sky-800 tracking-[0.25em] bg-sky-100/60 px-2.5 py-1 rounded-full">
                    IIX COMPLIANCE ENGINE RUNNING
                  </span>
                  <p className="text-xs font-medium text-slate-800 animate-pulse transition-all duration-300">
                    {loadingMessages[loadingStep]}
                  </p>
                  <p className="text-[10px] text-slate-400">Structuring custom evaluation criteria under a gender-lens, sustainable finance framework.</p>
                </div>
              </motion.div>
            )}

            {/* 3. Error State */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
              >
                <div className="h-14 w-14 rounded-full bg-red-50 flex items-center justify-center text-red-600 border border-red-200">
                  <AlertCircle className="h-7 w-7" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-bold text-slate-900 text-sm">Could Not Generate Diagnostic</h4>
                  <p className="text-xs text-red-600 leading-relaxed bg-red-50 p-3 rounded-xl border border-red-100">
                    {error}
                  </p>
                </div>
                <p className="text-[9px] text-slate-400 max-w-xs">
                  Ensure the backend dev server is active and the GEMINI_API_KEY environment variable is configured in the Secrets manager.
                </p>
              </motion.div>
            )}

            {/* 4. Report Render State */}
            {!loading && report && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 h-full flex flex-col"
              >
                {/* Header Profile Stats */}
                <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row items-stretch justify-between gap-4">
                  <div className="space-y-1 justify-center flex flex-col">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Evaluation Profile</span>
                    <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                      {industryType}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Navigation className="h-2.5 w-2.5 text-slate-400 rotate-45" /> {location}
                    </span>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center gap-4 shrink-0 justify-between sm:justify-start">
                    <div className="text-center sm:text-right">
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Assessment Index</span>
                      <div className="flex items-baseline gap-1 justify-end">
                        <span className="text-xl font-bold font-mono text-sky-800">{report.enterpriseScore}</span>
                        <span className="text-[10px] text-slate-400">/100</span>
                      </div>
                    </div>

                    {/* Circular score bar */}
                    <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center bg-white relative">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          stroke="#e2e8f0"
                          strokeWidth="3.5"
                          fill="transparent"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          stroke="#0369a1"
                          strokeWidth="3.5"
                          fill="transparent"
                          strokeDasharray={113}
                          strokeDashoffset={113 - (113 * report.enterpriseScore) / 100}
                        />
                      </svg>
                      <span className="absolute text-[9px] font-mono font-bold text-sky-800">{report.enterpriseScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Sub Navigation Tabs */}
                <div className="flex border-b border-slate-200 overflow-x-auto gap-1">
                  {[
                    { id: 'diagnostic', label: 'SME Diagnostic (IIX)' },
                    { id: 'outlook', label: 'Upskilling & Strategic' },
                    { id: 'blueprint', label: 'Value Chain Position' },
                    { id: 'climate', label: 'Physical Hazard Index' },
                    { id: 'transition', label: 'Transitional Risks' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`text-[10px] font-bold uppercase tracking-wider py-2 px-3 border-b-2 cursor-pointer transition-all whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'border-sky-800 text-sky-800 bg-sky-50/50 rounded-t-lg'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Active Tab Content Display */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 flex-1 overflow-y-auto max-h-[380px]">
                  {activeTab === 'diagnostic' && (
                    <div className="space-y-6">
                      {/* Interactive Progress Bar */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                            <TrendingUp className="h-4 w-4 text-sky-700" /> IIX Last-Mile Evaluation Progress
                          </span>
                          <span className="font-mono text-[10px] text-sky-800 bg-sky-100/60 px-2 py-0.5 rounded-full font-bold">
                            {totalAnsweredCount} / {report.evaluationQuestions.length} completed
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-sky-800 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <p className="text-[9px] text-slate-400">
                          Upskill SMEs by running this diagnostic questionnaire. Checking items off tracks baseline compliance and investment readiness.
                        </p>
                      </div>

                      {/* Question Cards */}
                      <div className="space-y-4">
                        {report.evaluationQuestions.map((item, i) => {
                          const isChecked = !!answeredQuestions[i];
                          return (
                            <div 
                              key={i} 
                              onClick={() => toggleQuestionAnswered(i)}
                              className={`p-4 rounded-xl border transition-all cursor-pointer select-none flex gap-3 items-start ${
                                isChecked 
                                  ? 'bg-sky-50/30 border-sky-300 shadow-xs' 
                                  : 'bg-white border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <div className="shrink-0 mt-0.5">
                                {isChecked ? (
                                  <CheckSquare className="h-4.5 w-4.5 text-sky-800" />
                                ) : (
                                  <Square className="h-4.5 w-4.5 text-slate-400 hover:text-slate-600" />
                                )}
                              </div>
                              <div className="space-y-2 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="bg-sky-100 text-sky-800 text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded-md">
                                    {item.criterion}
                                  </span>
                                  {isChecked && (
                                    <span className="bg-emerald-100 text-emerald-800 text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded-md flex items-center gap-0.5">
                                      <Award className="h-2.5 w-2.5" /> Checked / Addressed
                                    </span>
                                  )}
                                </div>
                                <h5 className={`text-xs font-bold leading-normal ${isChecked ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                                  {item.question}
                                </h5>
                                
                                <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg">
                                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                    Upskilling advisory & contextual tip
                                  </span>
                                  <p className="text-[10px] text-slate-600 leading-normal">
                                    {item.contextualTip}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeTab === 'outlook' && (
                    <div className="prose max-w-none space-y-4">
                      <div className="bg-sky-50/50 border border-sky-200 rounded-xl p-3 flex gap-2 items-start">
                        <Award className="h-4.5 w-4.5 text-sky-700 shrink-0 mt-0.5 animate-bounce" />
                        <p className="text-[10px] text-sky-800 leading-normal">
                          <strong>Impact Alignment Indicator:</strong> Apply the guidance below to align enterprise criteria with institutional micro-lenders and multilateral gender financing.
                        </p>
                      </div>
                      {parseMarkdownToReact(report.strategicOutlook)}
                    </div>
                  )}

                  {activeTab === 'blueprint' && (
                    <div className="prose max-w-none">
                      {parseMarkdownToReact(report.blueprint)}
                    </div>
                  )}

                  {activeTab === 'climate' && (
                    <div className="prose max-w-none space-y-2">
                      <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-3 flex gap-2 items-start mb-2">
                        <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                        <p className="text-[10px] text-amber-800 leading-normal">
                          <strong>Vulnerability Index:</strong> Key local physical risks must be addressed through resilient infrastructure parameters.
                        </p>
                      </div>
                      {parseMarkdownToReact(report.climateRisks)}
                    </div>
                  )}

                  {activeTab === 'transition' && (
                    <div className="prose max-w-none">
                      {parseMarkdownToReact(report.transitionRisks)}
                    </div>
                  )}
                </div>

                {/* Download and generate new triggers */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={downloadReport}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer shadow-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Evaluation dossier
                  </button>

                  <button
                    onClick={() => {
                      setReport(null);
                      setLocation('');
                      setIndustryType('');
                      setCurrentMitigation('');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 px-5 py-3 text-xs font-bold uppercase tracking-widest text-slate-700 transition-all cursor-pointer"
                  >
                    Reset Evaluator
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
