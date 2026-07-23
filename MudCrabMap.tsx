import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, TrendingUp, Info, Award, DollarSign, Filter, RefreshCw, Anchor, Flag } from 'lucide-react';

interface ProvinceData {
  province: string;
  mudCrabValue: number;
  mudCrabPrice: number;
  bscValue: number;
  bscPrice: number;
  x: number;
  y: number;
  isExportHub?: boolean;
}

const provinceDataList: ProvinceData[] = [
  { province: "South Sulawesi", bscValue: 103995960.71, bscPrice: 1.96, mudCrabValue: 26553824.87, mudCrabPrice: 2.09, x: 425, y: 185 },
  { province: "Bangka Belitung Islands", bscValue: 43514234.33, bscPrice: 2.89, mudCrabValue: 14242744.50, mudCrabPrice: 3.70, x: 215, y: 185 },
  { province: "West Java", bscValue: 35761405.45, bscPrice: 3.52, mudCrabValue: 6745663.30, mudCrabPrice: 2.88, x: 235, y: 245 },
  { province: "East Java", bscValue: 34191285.10, bscPrice: 3.60, mudCrabValue: 7750338.91, mudCrabPrice: 3.72, x: 335, y: 260, isExportHub: true },
  { province: "Central Kalimantan", bscValue: 8428828.33, bscPrice: 3.88, mudCrabValue: 29154682.53, mudCrabPrice: 4.07, x: 315, y: 155 },
  { province: "North Sumatra", bscValue: 17628773.00, bscPrice: 3.29, mudCrabValue: 13092488.59, mudCrabPrice: 3.00, x: 105, y: 105 },
  { province: "West Kalimantan", bscValue: 6919407.94, bscPrice: 3.14, mudCrabValue: 13124858.21, mudCrabPrice: 3.56, x: 275, y: 135 },
  { province: "South Kalimantan", bscValue: 15222741.73, bscPrice: 1.66, mudCrabValue: 994771.06, mudCrabPrice: 3.23, x: 345, y: 185 },
  { province: "Southwest Papua", bscValue: 18149.12, bscPrice: 4.43, mudCrabValue: 10674505.46, mudCrabPrice: 3.26, x: 615, y: 165 },
  { province: "South Sumatra", bscValue: 4675003.46, bscPrice: 4.45, mudCrabValue: 7061668.28, mudCrabPrice: 4.66, x: 165, y: 195 },
  { province: "Southeast Sulawesi", bscValue: 7513183.01, bscPrice: 2.79, mudCrabValue: 3374519.30, mudCrabPrice: 3.45, x: 475, y: 185 },
  { province: "East Kalimantan", bscValue: 2801161.99, bscPrice: 2.20, mudCrabValue: 6871932.49, mudCrabPrice: 2.26, x: 365, y: 125 },
  { province: "West Nusa Tenggara", bscValue: 3558998.48, bscPrice: 2.10, mudCrabValue: 1562927.10, mudCrabPrice: 3.43, x: 415, y: 275 },
  { province: "Riau Islands", bscValue: 3868142.21, bscPrice: 1.61, mudCrabValue: 958583.48, mudCrabPrice: 3.56, x: 195, y: 95 },
  { province: "Aceh", bscValue: 2368958.36, bscPrice: 2.12, mudCrabValue: 5231484.30, mudCrabPrice: 2.60, x: 65, y: 75, isExportHub: true },
  { province: "Riau", bscValue: 788712.13, bscPrice: 3.29, mudCrabValue: 3274975.79, mudCrabPrice: 4.19, x: 145, y: 135 },
  { province: "West Sumatra", bscValue: 1283607.69, bscPrice: 3.12, mudCrabValue: 3240392.86, mudCrabPrice: 2.02, x: 125, y: 155 },
  { province: "West Papua", bscValue: 0, bscPrice: 0, mudCrabValue: 3561211.79, mudCrabPrice: 3.58, x: 645, y: 170 },
  { province: "Banten", bscValue: 2702448.47, bscPrice: 2.09, mudCrabValue: 15769.82, mudCrabPrice: 0.79, x: 215, y: 250, isExportHub: true },
  { province: "Central Java", bscValue: 9642938.17, bscPrice: 3.62, mudCrabValue: 2344833.31, mudCrabPrice: 3.61, x: 285, y: 255, isExportHub: true },
  { province: "Jambi", bscValue: 202074.98, bscPrice: 2.19, mudCrabValue: 3056965.00, mudCrabPrice: 3.46, x: 155, y: 165, isExportHub: true },
  { province: "North Kalimantan", bscValue: 19809.10, bscPrice: 1.41, mudCrabValue: 2790261.45, mudCrabPrice: 3.53, x: 360, y: 85 },
  { province: "Maluku", bscValue: 148070.27, bscPrice: 1.79, mudCrabValue: 1353935.54, mudCrabPrice: 2.76, x: 555, y: 175 },
  { province: "South Papua", bscValue: 0, bscPrice: 0, mudCrabValue: 1312878.68, mudCrabPrice: 2.66, x: 725, y: 215 },
  { province: "Lampung", bscValue: 12778032.92, bscPrice: 2.78, mudCrabValue: 571033.34, mudCrabPrice: 3.09, x: 185, y: 225 },
  { province: "West Sulawesi", bscValue: 10623.88, bscPrice: 1.66, mudCrabValue: 662276.94, mudCrabPrice: 3.40, x: 425, y: 160 },
  { province: "East Nusa Tenggara", bscValue: 56162.68, bscPrice: 2.77, mudCrabValue: 421801.08, mudCrabPrice: 2.37, x: 475, y: 280 },
  { province: "Central Sulawesi", bscValue: 101922.81, bscPrice: 3.21, mudCrabValue: 350698.58, mudCrabPrice: 2.61, x: 445, y: 145 },
  { province: "North Sulawesi", bscValue: 0, bscPrice: 0, mudCrabValue: 287342.65, mudCrabPrice: 3.02, x: 485, y: 95 },
  { province: "Central Papua", bscValue: 0, bscPrice: 0, mudCrabValue: 251985.06, mudCrabPrice: 2.49, x: 685, y: 190 },
  { province: "Bengkulu", bscValue: 7027.25, bscPrice: 1.88, mudCrabValue: 52510.72, mudCrabPrice: 1.55, x: 135, y: 185 },
  { province: "Special Region of Yogyakarta", bscValue: 23405.73, bscPrice: 2.48, mudCrabValue: 51238.07, mudCrabPrice: 3.81, x: 295, y: 265 },
  { province: "Gorontalo", bscValue: 17042.47, bscPrice: 2.08, mudCrabValue: 3209.30, mudCrabPrice: 1.76, x: 465, y: 110, isExportHub: true },
  { province: "North Maluku", bscValue: 0, bscPrice: 0, mudCrabValue: 442.66, mudCrabPrice: 4.43, x: 545, y: 115 },
  { province: "Jakarta (Special Capital Region)", bscValue: 158694.15, bscPrice: 3.12, mudCrabValue: 1250000.00, mudCrabPrice: 4.50, x: 228, y: 245, isExportHub: true },
  { province: "Papua", bscValue: 97662.19, bscPrice: 2.25, mudCrabValue: 0, mudCrabPrice: 0, x: 710, y: 175 },
  { province: "Bali", bscValue: 0, bscPrice: 0, mudCrabValue: 850500.00, mudCrabPrice: 4.25, x: 388, y: 270, isExportHub: true }
];

export default function MudCrabMap() {
  const [searchTerm, setSearchTerm] = useState("");
  const [crabType, setCrabType] = useState<'all' | 'bsc' | 'mud'>('all');
  const [selectedProvinceName, setSelectedProvinceName] = useState<string | null>(null);
  const [hoveredProvinceName, setHoveredProvinceName] = useState<string | null>(null);
  const [minProductionFilter, setMinProductionFilter] = useState<number>(0);

  // Dynamic processed list depending on selected species
  const processedData = useMemo(() => {
    return provinceDataList.map(p => {
      let val = 0;
      let priceLabel = "";
      if (crabType === 'all') {
        val = p.bscValue + p.mudCrabValue;
        priceLabel = `BSC: $${p.bscPrice ? p.bscPrice.toFixed(2) : '0.00'}/kg | Mud: $${p.mudCrabPrice ? p.mudCrabPrice.toFixed(2) : '0.00'}/kg`;
      } else if (crabType === 'bsc') {
        val = p.bscValue;
        priceLabel = p.bscPrice ? `$${p.bscPrice.toFixed(2)}/kg` : "N/A";
      } else {
        val = p.mudCrabValue;
        priceLabel = p.mudCrabPrice ? `$${p.mudCrabPrice.toFixed(2)}/kg` : "N/A";
      }

      return {
        ...p,
        value: val,
        priceLabel
      };
    });
  }, [crabType]);

  // Dynamic stats
  const totalProductionUsd = useMemo(() => {
    return processedData.reduce((acc, curr) => acc + curr.value, 0);
  }, [processedData]);

  const sortedProvinces = useMemo(() => {
    return [...processedData].sort((a, b) => b.value - a.value);
  }, [processedData]);

  const topProducer = useMemo(() => {
    return sortedProvinces[0] || { province: "N/A" };
  }, [sortedProvinces]);

  const filteredProvinces = useMemo(() => {
    return sortedProvinces.filter(p => {
      const matchesSearch = p.province.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesProduction = p.value >= minProductionFilter;
      return matchesSearch && matchesProduction;
    });
  }, [sortedProvinces, searchTerm, minProductionFilter]);

  const selectedProvince = useMemo(() => {
    return processedData.find(p => p.province === selectedProvinceName) || null;
  }, [processedData, selectedProvinceName]);

  const hoveredProvince = useMemo(() => {
    return processedData.find(p => p.province === hoveredProvinceName) || null;
  }, [processedData, hoveredProvinceName]);

  const maxProductionValue = useMemo(() => {
    return Math.max(...processedData.map(d => d.value), 1);
  }, [processedData]);

  const handleSelectProvinceName = (provName: string) => {
    if (selectedProvinceName === provName) {
      setSelectedProvinceName(null);
    } else {
      setSelectedProvinceName(provName);
    }
  };

  const getProvinceColorClasses = (val: number, isHighlighted: boolean) => {
    if (isHighlighted) {
      return "fill-emerald-500 stroke-emerald-700";
    }
    if (val === 0) {
      return "fill-slate-100 stroke-slate-200 opacity-40";
    }
    const pct = (val / maxProductionValue) * 100;
    if (pct >= 60) {
      return "fill-indigo-950 stroke-indigo-900";
    }
    if (pct >= 25) {
      return "fill-indigo-700 stroke-indigo-800";
    }
    if (pct >= 8) {
      return "fill-sky-600 stroke-sky-700";
    }
    if (pct >= 1.5) {
      return "fill-sky-400 stroke-sky-500";
    }
    return "fill-sky-100 stroke-sky-200";
  };

  const activeProvince = hoveredProvince || selectedProvince;

  return (
    <div className="space-y-6" id="crab-mapping-section">
      <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
        
        {/* Header Block with high-end contextual data */}
        <div className="bg-white border-b border-slate-150 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-sky-600" />
              <span className="text-[9px] font-mono font-bold text-sky-700 uppercase tracking-widest leading-none">
                National Production & Catch Distribution Analysis
              </span>
            </div>
            <h4 className="text-sm font-serif font-bold text-slate-800">
              Crab Totals & Valuation Map
            </h4>
            <p className="text-[11px] text-slate-500 leading-normal font-sans">
              Interactive distribution analysis showing Mud Crab (Cultivation) & Blue Swimming Crab (Catch) outputs across Indonesia.
            </p>
          </div>
          
          {/* Key Stat Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-sky-50 border border-sky-100 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-3xs">
              <div className="p-1.5 bg-sky-100 rounded-lg text-sky-700">
                <DollarSign className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider leading-none">
                  Total Active Value
                </span>
                <span className="text-sm font-serif font-extrabold text-sky-900">
                  ${totalProductionUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
            
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-3xs">
              <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-700">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider leading-none">
                  Top Producer ({crabType === 'all' ? 'Combined' : crabType === 'bsc' ? 'BSC' : 'Mud'})
                </span>
                <span className="text-sm font-sans font-bold text-emerald-900 block leading-tight truncate max-w-[140px]">
                  {topProducer.province}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Species Select Toggle Bar */}
        <div className="bg-slate-100/60 border-b border-slate-150 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
            Select Commercial Species Profile:
          </span>
          <div className="flex bg-white border border-slate-200 p-0.5 rounded-lg shadow-2xs">
            <button
              onClick={() => { setCrabType('all'); setSelectedProvinceName(null); }}
              className={`px-3 py-1 text-[10.5px] font-bold rounded-md transition-all cursor-pointer ${
                crabType === 'all' ? 'bg-sky-900 text-white shadow-3xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              All Crabs (Combined)
            </button>
            <button
              onClick={() => { setCrabType('bsc'); setSelectedProvinceName(null); }}
              className={`px-3 py-1 text-[10.5px] font-bold rounded-md transition-all cursor-pointer ${
                crabType === 'bsc' ? 'bg-sky-900 text-white shadow-3xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Blue Swimming Crab (Catch)
            </button>
            <button
              onClick={() => { setCrabType('mud'); setSelectedProvinceName(null); }}
              className={`px-3 py-1 text-[10.5px] font-bold rounded-md transition-all cursor-pointer ${
                crabType === 'mud' ? 'bg-sky-900 text-white shadow-3xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Mud Crab (Cultivation)
            </button>
          </div>
        </div>

        {/* Search, Filter & Quick actions bar */}
        <div className="p-4 bg-slate-50/70 border-b border-slate-150 flex flex-col md:flex-row items-center gap-3.5">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search province..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3.5 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500 focus:ring-1 focus:ring-sky-500 font-sans"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-[10px] font-mono text-slate-450 font-bold uppercase tracking-wider flex items-center gap-1">
              <Filter className="h-3 w-3" /> Filter Production:
            </span>
            <button
              onClick={() => setMinProductionFilter(0)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                minProductionFilter === 0
                  ? 'bg-sky-900 text-white border-sky-950 shadow-3xs'
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Regions
            </button>
            <button
              onClick={() => setMinProductionFilter(5000000)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                minProductionFilter === 5000000
                  ? 'bg-sky-900 text-white border-sky-950 shadow-3xs'
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-100'
              }`}
            >
              &gt; $5.0M High Output
            </button>
            <button
              onClick={() => setMinProductionFilter(10000000)}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                minProductionFilter === 10000000
                  ? 'bg-sky-900 text-white border-sky-950 shadow-3xs'
                  : 'bg-white text-slate-650 border-slate-200 hover:bg-slate-100'
              }`}
            >
              &gt; $10.0M Hubs
            </button>
            {(searchTerm || minProductionFilter > 0 || selectedProvinceName) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setMinProductionFilter(0);
                  setSelectedProvinceName(null);
                }}
                className="flex items-center gap-1 text-[10px] font-bold text-rose-600 hover:text-rose-700 px-2 py-1 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-150 ml-auto md:ml-0 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-2.5 w-2.5" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Main Content Split Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
          
          {/* Map Area */}
          <div className="lg:col-span-7 bg-slate-900/5/5 relative flex flex-col items-center justify-center p-6 border-r border-slate-150 overflow-hidden select-none">
            
            {/* Compass / Map Decoration */}
            <div className="absolute top-4 left-4 flex flex-col text-slate-350 select-none">
              <span className="text-[12px] font-serif tracking-widest font-bold">N</span>
              <div className="w-0.5 h-6 bg-slate-300 ml-1.5 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-sky-600 rotate-45 transform"></div>
              </div>
            </div>

            {/* Color Scale Legend */}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs border border-slate-200 px-3 py-2 rounded-xl text-[9px] font-mono text-slate-500 flex flex-col gap-2 shadow-2xs max-w-[280px]">
              <span className="font-extrabold uppercase tracking-widest text-slate-600 block leading-none">
                Color Scale (Value USD)
              </span>
              <div className="flex flex-col gap-1.5 pt-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-indigo-950 border border-indigo-900 inline-block shrink-0"></span>
                  <span className="font-semibold text-slate-700">Ultra-High Output (&gt; 60%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-indigo-700 border border-indigo-800 inline-block shrink-0"></span>
                  <span className="font-semibold text-slate-700">High Output (25% - 60%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-sky-600 border border-sky-700 inline-block shrink-0"></span>
                  <span className="font-semibold text-slate-700">Moderate-High (8% - 25%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-sky-400 border border-sky-500 inline-block shrink-0"></span>
                  <span className="font-semibold text-slate-700">Moderate (1.5% - 8%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-sky-100 border border-sky-200 inline-block shrink-0"></span>
                  <span className="font-semibold text-slate-700">Developing (&lt; 1.5%)</span>
                </div>
                <div className="flex items-center gap-2 border-t border-slate-100 pt-1.5 mt-0.5">
                  <span className="flex items-center justify-center w-3 h-3 text-amber-500 shrink-0">
                    <Flag className="h-3 w-3 fill-amber-500 text-amber-500" />
                  </span>
                  <span className="font-bold text-amber-700">Flagged Export Hub</span>
                </div>
              </div>
            </div>

            {/* Actual Map SVG */}
            <div className="w-full h-auto max-w-[680px]">
              <svg 
                viewBox="0 0 800 340" 
                className="w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simplified geographic base shapes of major islands */}
                <g className="fill-slate-150 stroke-slate-250/90" strokeWidth="1.2">
                  {/* Sumatra */}
                  <path d="M 45,65 L 75,55 L 115,50 L 150,85 L 205,155 L 210,185 L 200,210 L 180,215 L 145,190 L 105,160 L 75,130 L 45,85 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Java */}
                  <path d="M 195,245 L 215,245 L 245,250 L 290,255 L 340,260 L 375,265 L 380,272 L 345,272 L 290,265 L 220,258 L 195,252 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Kalimantan */}
                  <path d="M 260,115 L 285,100 L 315,90 L 340,80 L 360,95 L 375,115 L 370,165 L 345,195 L 305,190 L 275,185 L 255,150 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Sulawesi */}
                  <path d="M 415,135 L 435,135 L 440,115 L 465,110 L 485,95 L 490,105 L 470,115 L 460,125 L 475,145 L 490,165 L 485,175 L 470,160 L 472,185 L 465,195 L 450,195 L 445,155 L 420,155 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Papua */}
                  <path d="M 600,165 C 605,150 620,155 635,165 T 665,170 T 705,180 L 755,185 L 755,225 L 725,220 L 680,215 L 640,195 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Bali & Nusa Tenggara Chains */}
                  <path d="M 383,270 L 398,272 L 395,275 L 383,273 Z M 400,273 L 418,275 L 415,279 L 400,276 Z M 423,277 L 448,279 L 445,283 L 423,280 Z M 455,280 L 515,285 L 512,289 L 455,284 Z" className="transition-all hover:fill-slate-200 duration-300" />
                  {/* Bangka Belitung */}
                  <circle cx="215" cy="180" r="5" className="transition-all hover:fill-slate-200" />
                  <circle cx="228" cy="183" r="4" className="transition-all hover:fill-slate-200" />
                  {/* Riau Islands */}
                  <circle cx="185" cy="100" r="3" />
                  <circle cx="195" cy="95" r="3.5" />
                  {/* Maluku Scatter */}
                  <circle cx="530" cy="135" r="3.5" />
                  <circle cx="550" cy="155" r="4" />
                  <circle cx="540" cy="175" r="3.5" />
                  <circle cx="565" cy="165" r="3" />
                </g>

                {/* Grid guidelines */}
                <g className="stroke-slate-200/45" strokeWidth="0.8" strokeDasharray="3,3">
                  <line x1="0" y1="85" x2="800" y2="85" />
                  <line x1="0" y1="170" x2="800" y2="170" />
                  <line x1="0" y1="255" x2="800" y2="255" />
                  <line x1="200" y1="0" x2="200" y2="340" />
                  <line x1="400" y1="0" x2="400" y2="340" />
                  <line x1="600" y1="0" x2="600" y2="340" />
                </g>

                {/* Plot Consistent-sized Province dots with sequential Color Scale and Interactive triggers */}
                {filteredProvinces.map((prov) => {
                  const baseRadius = 8.5;
                  const isSelected = selectedProvinceName === prov.province;
                  const isHovered = hoveredProvinceName === prov.province;
                  const isHighlighted = isSelected || isHovered;
                  const rankIndex = sortedProvinces.findIndex(p => p.province === prov.province) + 1;

                  const radius = isHighlighted ? baseRadius + 3 : baseRadius;
                  const colorClasses = getProvinceColorClasses(prov.value, isHighlighted);

                  return (
                    <g 
                      key={prov.province} 
                      className="cursor-pointer"
                      onClick={() => handleSelectProvinceName(prov.province)}
                      onMouseEnter={() => setHoveredProvinceName(prov.province)}
                      onMouseLeave={() => setHoveredProvinceName(null)}
                    >
                      {/* Interactive Ripple ring for active elements */}
                      {isHighlighted && (
                        <circle 
                          cx={prov.x} 
                          cy={prov.y} 
                          r={radius + 6} 
                          className="fill-none stroke-emerald-500/35" 
                          strokeWidth="1.5"
                          style={{ transformOrigin: `${prov.x}px ${prov.y}px` }}
                        />
                      )}

                      {/* Flag Indicator for Export Hubs */}
                      {prov.isExportHub && (
                        <g className="pointer-events-none">
                          {/* Flagpole */}
                          <line 
                            x1={prov.x} 
                            y1={prov.y - radius} 
                            x2={prov.x} 
                            y2={prov.y - radius - 8} 
                            stroke="#d97706" 
                            strokeWidth="1.1" 
                          />
                          {/* Flag banner */}
                          <polygon 
                            points={`${prov.x},${prov.y - radius - 8} ${prov.x + 5.5},${prov.y - radius - 6} ${prov.x},${prov.y - radius - 4}`} 
                            className="fill-amber-500 stroke-amber-600" 
                            strokeWidth="0.3" 
                          />
                        </g>
                      )}

                      {/* Main Data Marker */}
                      <circle 
                        cx={prov.x} 
                        cy={prov.y} 
                        r={radius} 
                        className={`transition-all duration-300 ${colorClasses}`}
                        strokeWidth={isHighlighted ? 2.2 : 1.2}
                      />

                      {/* Small rank text overlay */}
                      <text
                        x={prov.x}
                        y={prov.y + 2.5}
                        textAnchor="middle"
                        className={`text-[6.5px] font-mono font-extrabold pointer-events-none select-none ${
                          isHighlighted ? 'fill-white' : prov.value >= (maxProductionValue * 0.1) ? 'fill-white' : 'fill-slate-700'
                        }`}
                      >
                        #{rankIndex}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Map Instruction tag */}
            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold font-mono text-slate-400">
              <Info className="h-3 w-3 text-sky-600 shrink-0" />
              <span>Hover or tap bubble coordinates to inspect values per species.</span>
            </div>
          </div>

          {/* Leaderboard Panel */}
          <div className="lg:col-span-5 bg-white flex flex-col min-h-[380px]">
            
            {/* Active Details Box */}
            <div className="p-4 bg-slate-50 border-b border-slate-150 min-h-[145px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeProvince ? (
                  <motion.div
                    key={activeProvince.province}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.12 }}
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-emerald-600 shrink-0" />
                          <h5 className="font-serif font-extrabold text-slate-800 text-[14px]">
                            {activeProvince.province}
                          </h5>
                        </div>
                        {activeProvince.isExportHub && (
                          <div className="flex items-center gap-1 text-[8.5px] font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200/60 rounded px-1.5 py-0.5 w-max mt-1">
                            <Anchor className="h-2.5 w-2.5 text-amber-600" />
                            <span>OFFICIAL EXPORT HUB</span>
                          </div>
                        )}
                      </div>
                      <span className="text-[9.5px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Rank #{sortedProvinces.findIndex(p => p.province === activeProvince.province) + 1}
                      </span>
                    </div>

                    {/* Detailed Species Breakdown on Tooltip Card */}
                    <div className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-150 shadow-3xs text-[11px]">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1.5 mb-1.5">
                        <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider">Commercial Group</span>
                        <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wider">Valuation & Unit Price</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-650 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span> Blue Swimming Crab:
                        </span>
                        <span className="font-mono text-slate-800 font-bold">
                          ${activeProvince.bscValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          <span className="text-[9.5px] font-normal text-slate-450 ml-1">
                            (${activeProvince.bscPrice > 0 ? activeProvince.bscPrice.toFixed(2) : '0.00'}/kg)
                          </span>
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-650 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Mud Crab Cultivation:
                        </span>
                        <span className="font-mono text-slate-800 font-bold">
                          ${activeProvince.mudCrabValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          <span className="text-[9.5px] font-normal text-slate-450 ml-1">
                            (${activeProvince.mudCrabPrice > 0 ? activeProvince.mudCrabPrice.toFixed(2) : '0.00'}/kg)
                          </span>
                        </span>
                      </div>

                      <div className="flex justify-between items-center border-t border-slate-100 pt-1.5 mt-1 text-slate-900 font-bold">
                        <span>Combined Total:</span>
                        <span className="font-mono">
                          ${(activeProvince.bscValue + activeProvince.mudCrabValue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-mono text-slate-450 pt-1">
                      <span>National share of selected profile:</span>
                      <strong className="text-slate-800 font-bold">
                        {totalProductionUsd > 0 ? ((activeProvince.value / totalProductionUsd) * 100).toFixed(2) : '0.00'}%
                      </strong>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-4 space-y-1"
                  >
                    <MapPin className="h-5 w-5 text-slate-350 mx-auto animate-bounce" />
                    <p className="text-xs text-slate-500 font-medium">No Province Selected</p>
                    <p className="text-[10px] text-slate-400">Click a coordinate point or select a row in the registry table.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* List Header */}
            <div className="bg-slate-50/50 border-b border-slate-150 px-4 py-2.5 flex items-center justify-between text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              <span>Province Registry ({filteredProvinces.length})</span>
              <span>Value USD</span>
            </div>

            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto max-h-[280px] divide-y divide-slate-100">
              {filteredProvinces.length > 0 ? (
                filteredProvinces.map((prov, index) => {
                  const absoluteRank = sortedProvinces.findIndex(p => p.province === prov.province) + 1;
                  const isSelected = selectedProvinceName === prov.province;
                  const isHovered = hoveredProvinceName === prov.province;
                  const isHighlighted = isSelected || isHovered;

                  return (
                    <div
                      key={prov.province}
                      onClick={() => handleSelectProvinceName(prov.province)}
                      onMouseEnter={() => setHoveredProvinceName(prov.province)}
                      onMouseLeave={() => setHoveredProvinceName(null)}
                      className={`px-4 py-3 text-left flex items-center justify-between transition-colors cursor-pointer ${
                        isHighlighted 
                          ? 'bg-sky-50/80 font-medium text-sky-950' 
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`text-[9.5px] font-mono font-extrabold w-5 shrink-0 ${
                          absoluteRank <= 3 ? 'text-amber-600' : 'text-slate-400'
                        }`}>
                          #{absoluteRank}
                        </span>
                        <div className="truncate">
                          <span className="text-xs font-sans font-medium flex items-center gap-1.5 truncate leading-tight">
                            {prov.province}
                            {prov.isExportHub && (
                              <span className="inline-flex items-center gap-0.5 px-1 py-0.2 text-[8px] font-extrabold font-mono text-amber-700 bg-amber-50 border border-amber-250 rounded scale-[0.9] origin-left">
                                <Flag className="h-2.2 w-2.2 fill-amber-500 text-amber-500" /> HUB
                              </span>
                            )}
                          </span>
                          <span className="text-[9.5px] font-mono text-slate-400 block leading-none pt-0.5">
                            {prov.priceLabel}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0 pl-2">
                        <span className="text-xs font-mono font-bold text-slate-800">
                          ${prov.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-[9.5px] font-mono text-slate-400 block leading-none pt-0.5">
                          {totalProductionUsd > 0 ? ((prov.value / totalProductionUsd) * 100).toFixed(1) : '0.0'}% share
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-xs text-slate-400 italic">
                  No matching provinces found. Try adjusting filters or search string.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
