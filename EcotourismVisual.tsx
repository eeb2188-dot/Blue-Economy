import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Search, 
  Compass, 
  Shield, 
  Award, 
  Globe, 
  Info, 
  Star, 
  Eye, 
  Activity, 
  ChevronRight, 
  TrendingUp, 
  Layers,
  Heart,
  Compass as CompassIcon,
  TreePine
} from 'lucide-react';
import { provincesData, ibeiProvincesData, coastalVillageStats } from './IndonesiaIndexMap';

// Custom interfaces for Eco-tourism data
interface EcotourismProvinceMetric {
  id: string;
  name: string;
  island: string;
  x: number;
  y: number;
  // Policy Metrics
  tourismDimensionPolicy: number; // 1.0 (Management Plan) vs 0.0 (No Active Plan)
  conservationDimensionPolicy: number; // EVIKA score
  // IBEI Metrics
  resourceQualityIBEI: number; // Marine Resource Quality & Conservation subdimension
  // MFBEI Metrics
  tourismMFBEI: number; // Tourism score in MFBEI
  // Subscores & Composite (0 - 100)
  subscoreTourismPolicy: number; // max 33.333
  subscoreConservationEVIKA: number; // max 16.666
  subscoreResourceIBEI: number; // max 16.666
  subscoreTourismMFBEI: number; // max 33.333
  compositeScore: number; // total out of 100
}

export default function EcotourismVisual() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>("bali");
  const [activeMetricTab, setActiveMetricTab] = useState<'composite' | 'policy_tourism' | 'policy_conservation' | 'ibei_resource' | 'mfbei_tourism'>('composite');
  const [hoveredProvinceId, setHoveredProvinceId] = useState<string | null>(null);

  // List of provinces with active tourism management plans in the Policy framework
  const activeTourismPlansPolicy = useMemo(() => [
    'bali', 'bangka_belitung', 'central_java', 'yogyakarta', 'east_java',
    'east_nusa_tenggara', 'jakarta', 'north_maluku', 'north_sulawesi',
    'north_sumatera', 'riau_islands', 'southeast_sulawesi', 'southwest_papua',
    'west_nusa_tenggara'
  ], []);

  // EVIKA scores (Conservation Dimension from Policy framework)
  const evikaScores: Record<string, number> = useMemo(() => ({
    aceh: 0.51, north_sumatera: 0.34, south_sumatera: 0.0, west_sumatera: 0.59, 
    bengkulu: 0.0, riau: 0.61, riau_islands: 0.58, jambi: 0.0, lampung: 0.56, 
    bangka_belitung: 0.41, west_kalimantan: 0.32, east_kalimantan: 0.53, 
    south_kalimantan: 0.65, central_kalimantan: 0.68, north_kalimantan: 0.31, 
    banten: 0.53, jakarta: 0.0, west_java: 0.65, central_java: 0.49, 
    yogyakarta: 0.62, east_java: 0.66, bali: 0.39, east_nusa_tenggara: 0.62, 
    west_nusa_tenggara: 0.67, gorontalo: 0.44, west_sulawesi: 0.21, 
    central_sulawesi: 0.59, north_sulawesi: 0.44, southeast_sulawesi: 0.46, 
    south_sulawesi: 0.36, north_maluku: 0.57, maluku: 0.57, west_papua: 0.43, 
    papua: 0.52, central_papua: 0.0, south_papua: 0.13, southwest_papua: 0.83
  }), []);

  // Combine datasets & compute composite score for Eco-tourism
  const ecotourismDataList: EcotourismProvinceMetric[] = useMemo(() => {
    return provincesData.map(prov => {
      const ibeiData = ibeiProvincesData[prov.id];
      const resourceQuality = ibeiData?.subdimensions?.resource_quality || 0.05;
      const tourismMFBEI = prov.subdimensions?.tourism || 0.15;
      const tourismPolicy = activeTourismPlansPolicy.includes(prov.id) ? 1.0 : 0.0;
      const conservationPolicy = evikaScores[prov.id] || 0.0;

      // Subscore calculations:
      // A. Tourism Dimension (Policy): max 33.333
      const subscoreTourismPolicy = tourismPolicy === 1.0 ? 33.333 : 0;
      // B. Conservation Score (EVIKA): max 16.666, linear
      const subscoreConservationEVIKA = conservationPolicy * 16.666;
      // C. Resource Quality (IBEI): max 16.666, tiered (High >= 0.20 -> 16.666, Medium >= 0.10 -> 11.111, Low < 0.10 -> 5.555)
      const subscoreResourceIBEI = resourceQuality >= 0.20 ? 16.666 : resourceQuality >= 0.10 ? 11.111 : 5.555;
      // D. Tourism Index (MFBEI): max 33.333, tiered (High >= 0.50 -> 33.333, Medium >= 0.20 -> 22.222, Low < 0.20 -> 11.111)
      const subscoreTourismMFBEI = tourismMFBEI >= 0.50 ? 33.333 : tourismMFBEI >= 0.20 ? 22.222 : 11.111;

      const compositeScore = subscoreTourismPolicy + subscoreConservationEVIKA + subscoreResourceIBEI + subscoreTourismMFBEI;

      return {
        id: prov.id,
        name: prov.name,
        island: prov.island,
        x: prov.x,
        y: prov.y,
        tourismDimensionPolicy: tourismPolicy,
        conservationDimensionPolicy: conservationPolicy,
        resourceQualityIBEI: resourceQuality,
        tourismMFBEI: tourismMFBEI,
        subscoreTourismPolicy,
        subscoreConservationEVIKA,
        subscoreResourceIBEI,
        subscoreTourismMFBEI,
        compositeScore
      };
    });
  }, [activeTourismPlansPolicy, evikaScores]);

  // Village Data, Tertiles, Scale Tiers & Quadrants derived from Territory / coastalVillageStats
  const villageDataSummary = useMemo(() => {
    const validList: { id: string; coastal: number; tourism: number; share: number }[] = [];
    const rawMap: Record<string, {
      coastalVillages: number | null;
      tourismVillages: number | null;
      totalVillages: number | null;
      sharePercent: number | null;
      sharePercentStr: string;
      hasDataError: boolean;
    }> = {};

    let unjoinedCount = 0;

    provincesData.forEach(prov => {
      const stats = coastalVillageStats[prov.id];
      if (!stats) {
        console.warn(`[Village Data Join] No coastalVillageStats found for province ID: ${prov.id} (${prov.name})`);
        unjoinedCount++;
        rawMap[prov.id] = {
          coastalVillages: null,
          tourismVillages: null,
          totalVillages: null,
          sharePercent: null,
          sharePercentStr: "no data",
          hasDataError: false
        };
        return;
      }

      const coastal = stats.totalCoastalVillages;
      const tourism = stats.marineTourismVillages;
      const total = stats.totalVillages;

      // Edge case: coastal_villages = 0 -> "n/a", never 0% or NaN; exclude from ranking/tertiles
      if (coastal === 0) {
        rawMap[prov.id] = {
          coastalVillages: 0,
          tourismVillages: tourism,
          totalVillages: total,
          sharePercent: null,
          sharePercentStr: "n/a",
          hasDataError: false
        };
        return;
      }

      // Check for data error: tourism > coastal
      const hasDataError = tourism > coastal;
      const share = (tourism / coastal) * 100;

      rawMap[prov.id] = {
        coastalVillages: coastal,
        tourismVillages: tourism,
        totalVillages: total,
        sharePercent: share,
        sharePercentStr: `${share.toFixed(1)}%`,
        hasDataError
      };

      validList.push({
        id: prov.id,
        coastal,
        tourism,
        share
      });
    });

    const N = validList.length;

    // Compute tertiles on coastal_tourism_villages
    const sortedByTourism = [...validList].sort((a, b) => a.tourism - b.tourism);
    const counts = sortedByTourism.map(p => p.tourism);

    const idxT1 = Math.floor(N / 3);
    const idxT2 = Math.floor((2 * N) / 3);

    const t1Cut = counts[idxT1 - 1] ?? 12; // bottom tertile upper bound
    const t2Cut = counts[idxT2 - 1] ?? 80; // middle tertile upper bound

    // Compute median share for quadrant splitting
    const sortedByShare = [...validList].sort((a, b) => a.share - b.share);
    const medianShare = sortedByShare[Math.floor(sortedByShare.length / 2)]?.share ?? 25.0;

    // Process final per-province result with Scale Tier & Quadrant
    const provinceDetails: Record<string, {
      coastalVillages: number | null;
      tourismVillages: number | null;
      totalVillages: number | null;
      sharePercentStr: string;
      scaleTier: string;
      quadrant: string;
      hasDataError: boolean;
    }> = {};

    provincesData.forEach(prov => {
      const raw = rawMap[prov.id];
      if (!raw || raw.coastalVillages === null || raw.coastalVillages === 0 || raw.tourismVillages === null) {
        provinceDetails[prov.id] = {
          coastalVillages: raw?.coastalVillages ?? null,
          tourismVillages: raw?.tourismVillages ?? null,
          totalVillages: raw?.totalVillages ?? null,
          sharePercentStr: raw?.sharePercentStr || "no data",
          scaleTier: "Insufficient data",
          quadrant: "Insufficient data",
          hasDataError: raw?.hasDataError || false
        };
        return;
      }

      // Determine scale tier
      let scaleTier = "LOW TOURISM VOLUME";
      if (raw.tourismVillages > t2Cut) {
        scaleTier = "HIGH TOURISM VOLUME";
      } else if (raw.tourismVillages > t1Cut) {
        scaleTier = "MODERATE TOURISM VOLUME";
      }

      // Quadrant determination (share x scale)
      const isHighShare = (raw.sharePercent !== null) && (raw.sharePercent >= medianShare);
      const isHighVolume = (scaleTier === "HIGH TOURISM VOLUME");

      let quadrant = "Minimal tourism activity";
      if (isHighShare && isHighVolume) {
        quadrant = "Established tourism coast";
      } else if (isHighShare && !isHighVolume) {
        quadrant = "Concentrated / small coastline";
      } else if (!isHighShare && isHighVolume) {
        quadrant = "Large coastline, low tourism penetration";
      } else {
        quadrant = "Minimal tourism activity";
      }

      provinceDetails[prov.id] = {
        coastalVillages: raw.coastalVillages,
        tourismVillages: raw.tourismVillages,
        totalVillages: raw.totalVillages,
        sharePercentStr: raw.sharePercentStr,
        scaleTier,
        quadrant,
        hasDataError: raw.hasDataError
      };
    });

    return {
      provinceDetails,
      t1Cut,
      t2Cut,
      medianShare,
      N,
      totalProvinces: provincesData.length,
      unjoinedCount
    };
  }, []);

  // Selected province full object
  const selectedProvince = useMemo(() => {
    return ecotourismDataList.find(p => p.id === selectedProvinceId) || ecotourismDataList[0];
  }, [selectedProvinceId, ecotourismDataList]);

  const selectedVillageDetail = useMemo(() => {
    return villageDataSummary.provinceDetails[selectedProvince.id] || {
      coastalVillages: null,
      tourismVillages: null,
      totalVillages: null,
      sharePercentStr: "no data",
      scaleTier: "Insufficient data",
      quadrant: "Insufficient data",
      hasDataError: false
    };
  }, [selectedProvince.id, villageDataSummary]);

  // Filtered provinces for sidebar/search
  const filteredProvinces = useMemo(() => {
    return ecotourismDataList.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => b.compositeScore - a.compositeScore);
  }, [ecotourismDataList, searchTerm]);

  // Leaders based on the selected metric tab
  const leadersList = useMemo(() => {
    const list = [...ecotourismDataList];
    if (activeMetricTab === 'composite') {
      return list.sort((a, b) => b.compositeScore - a.compositeScore).slice(0, 6);
    } else if (activeMetricTab === 'policy_tourism') {
      return list.filter(p => p.tourismDimensionPolicy === 1).slice(0, 6);
    } else if (activeMetricTab === 'policy_conservation') {
      return list.sort((a, b) => b.conservationDimensionPolicy - a.conservationDimensionPolicy).slice(0, 6);
    } else if (activeMetricTab === 'ibei_resource') {
      return list.sort((a, b) => b.resourceQualityIBEI - a.resourceQualityIBEI).slice(0, 6);
    } else if (activeMetricTab === 'mfbei_tourism') {
      return list.sort((a, b) => b.tourismMFBEI - a.tourismMFBEI).slice(0, 6);
    }
    return list.sort((a, b) => b.compositeScore - a.compositeScore).slice(0, 6);
  }, [ecotourismDataList, activeMetricTab]);

  // Get score rank for selected province
  const getProvinceRank = (provId: string, metric: 'composite' | 'policy_tourism' | 'policy_conservation' | 'ibei_resource' | 'mfbei_tourism') => {
    const list = [...ecotourismDataList];
    if (metric === 'composite') {
      list.sort((a, b) => b.compositeScore - a.compositeScore);
    } else if (metric === 'policy_tourism') {
      list.sort((a, b) => b.tourismDimensionPolicy - a.tourismDimensionPolicy);
    } else if (metric === 'policy_conservation') {
      list.sort((a, b) => b.conservationDimensionPolicy - a.conservationDimensionPolicy);
    } else if (metric === 'ibei_resource') {
      list.sort((a, b) => b.resourceQualityIBEI - a.resourceQualityIBEI);
    } else {
      list.sort((a, b) => b.tourismMFBEI - a.tourismMFBEI);
    }
    const idx = list.findIndex(p => p.id === provId);
    return idx !== -1 ? idx + 1 : '-';
  };

  const getMetricColor = (val: number, type: 'policy_tourism' | 'policy_conservation' | 'ibei_resource' | 'mfbei_tourism') => {
    if (type === 'policy_tourism') {
      return val === 1.0 ? 'text-emerald-700 bg-emerald-50 border-emerald-150' : 'text-slate-400 bg-slate-50 border-slate-150';
    }
    if (type === 'policy_conservation') {
      if (val >= 0.70) return 'text-purple-700 bg-purple-50 border-purple-150';
      if (val >= 0.40) return 'text-indigo-700 bg-indigo-50 border-indigo-150';
      if (val > 0) return 'text-sky-700 bg-sky-50 border-sky-150';
      return 'text-slate-400 bg-slate-50 border-slate-150';
    }
    if (type === 'ibei_resource') {
      if (val >= 0.25) return 'text-emerald-700 bg-emerald-50 border-emerald-150';
      if (val >= 0.12) return 'text-teal-700 bg-teal-50 border-teal-150';
      return 'text-sky-700 bg-sky-50 border-sky-150';
    }
    // mfbei_tourism
    if (val >= 0.60) return 'text-amber-700 bg-amber-50 border-amber-150';
    if (val >= 0.30) return 'text-orange-700 bg-orange-50 border-orange-150';
    return 'text-slate-500 bg-slate-50 border-slate-150';
  };

  return (
    <div className="space-y-6">
      {/* Map block and controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Map Visualization (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-5 rounded-2xl space-y-4 shadow-3xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="space-y-1">
              <span className="text-[9px] font-mono font-bold text-sky-700 uppercase tracking-wider block">
                Geospatial Indices
              </span>
              <h4 className="text-sm font-serif font-bold text-slate-800">
                Eco-Tourism & Marine Protected Area Network
              </h4>
            </div>
            
            {/* Tab filter for Map Colors */}
            <div className="flex flex-wrap gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200">
              {[
                { id: 'composite', label: 'COMPOSITE SCORE' },
                { id: 'policy_tourism', label: 'Policy Tourism' },
                { id: 'policy_conservation', label: 'Policy EVIKA' },
                { id: 'ibei_resource', label: 'IBEI Resource' },
                { id: 'mfbei_tourism', label: 'MFBEI Index' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveMetricTab(tab.id as any)}
                  className={`text-[8.5px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-md transition-all cursor-pointer ${
                    activeMetricTab === tab.id
                      ? 'bg-sky-900 text-white font-black shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Map canvas container */}
          <div className="relative w-full overflow-hidden border border-slate-100 rounded-xl bg-slate-50/55 aspect-[820/380] flex items-center justify-center">
            
            {/* SVG Interactive Canvas */}
            <svg 
              viewBox="0 0 820 380" 
              className="w-full h-auto select-none max-h-[380px]"
            >
              {/* Sumatra Silhouette */}
              <path 
                d="M 55,70 Q 120,110 220,225 L 240,250 L 220,265 L 180,240 L 120,180 Q 90,130 55,70 Z" 
                className="fill-slate-100/60 stroke-slate-200 stroke-2"
              />

              {/* Java Silhouette */}
              <path 
                d="M 245,320 L 415,330 Q 420,335 415,340 L 245,330 Q 240,325 245,320 Z" 
                className="fill-slate-100/60 stroke-slate-200 stroke-2"
              />

              {/* Kalimantan Silhouette */}
              <path 
                d="M 315,140 Q 370,120 420,130 L 425,180 Q 410,225 365,220 L 320,195 Z" 
                className="fill-slate-100/60 stroke-slate-200 stroke-2"
              />

              {/* Sulawesi Silhouette */}
              <path 
                d="M 480,140 L 510,140 L 525,125 L 545,135 Q 520,160 550,175 L 565,115 L 575,115 L 550,195 Q 560,215 540,220 L 520,185 L 495,230 L 480,225 Z" 
                className="fill-slate-100/60 stroke-slate-200 stroke-2"
              />

              {/* Papua Silhouette */}
              <path 
                d="M 685,165 Q 730,150 780,180 L 815,190 L 815,255 L 755,245 Q 710,230 685,195 Z" 
                className="fill-slate-100/60 stroke-slate-200 stroke-2"
              />

              {/* Province Nodes */}
              {ecotourismDataList.map((prov) => {
                const isSelected = selectedProvinceId === prov.id;
                const isHovered = hoveredProvinceId === prov.id;
                
                // Calculate dynamic color based on active tab
                let nodeColor = "#0284c7"; // defaults to sky-600
                if (activeMetricTab === 'composite') {
                  nodeColor = prov.compositeScore >= 70 ? '#059669' 
                    : prov.compositeScore >= 40 ? '#4f46e5' 
                    : '#0ea5e9';
                } else if (activeMetricTab === 'policy_tourism') {
                  nodeColor = prov.tourismDimensionPolicy === 1 ? '#059669' : '#94a3b8';
                } else if (activeMetricTab === 'policy_conservation') {
                  nodeColor = prov.conservationDimensionPolicy >= 0.60 ? '#7c3aed' 
                    : prov.conservationDimensionPolicy >= 0.30 ? '#4f46e5' 
                    : prov.conservationDimensionPolicy > 0 ? '#0ea5e9' : '#cbd5e1';
                } else if (activeMetricTab === 'ibei_resource') {
                  nodeColor = prov.resourceQualityIBEI >= 0.20 ? '#059669' 
                    : prov.resourceQualityIBEI >= 0.10 ? '#0d9488' : '#0ea5e9';
                } else if (activeMetricTab === 'mfbei_tourism') {
                  nodeColor = prov.tourismMFBEI >= 0.50 ? '#d97706' 
                    : prov.tourismMFBEI >= 0.20 ? '#ea580c' : '#475569';
                }

                return (
                  <g 
                    key={prov.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedProvinceId(prov.id)}
                    onMouseEnter={() => setHoveredProvinceId(prov.id)}
                    onMouseLeave={() => setHoveredProvinceId(null)}
                  >
                    {/* Pulsing ring for selection */}
                    {isSelected && (
                      <circle 
                        cx={prov.x} 
                        cy={prov.y} 
                        r="14" 
                        fill="none" 
                        stroke="#0f172a" 
                        strokeWidth="1.5" 
                        strokeDasharray="3 2"
                        className="animate-spin"
                        style={{ transformOrigin: `${prov.x}px ${prov.y}px`, animationDuration: '6s' }}
                      />
                    )}

                    {/* Hover Glow */}
                    {isHovered && (
                      <circle 
                        cx={prov.x} 
                        cy={prov.y} 
                        r="17" 
                        fill="none" 
                        stroke={nodeColor} 
                        strokeWidth="1.5" 
                        className="animate-ping opacity-50"
                        style={{ transformOrigin: `${prov.x}px ${prov.y}px` }}
                      />
                    )}

                    {/* Base Node Circle */}
                    <circle 
                      cx={prov.x} 
                      cy={prov.y} 
                      r={isSelected ? "8" : "5.5"} 
                      fill={nodeColor} 
                      stroke="#ffffff" 
                      strokeWidth="1.5" 
                      className="transition-all duration-200 shadow-sm"
                    />

                    {/* Simple dynamic label indicator */}
                    {(isSelected || isHovered) && (
                      <g>
                        {/* Background label panel */}
                        <rect 
                          x={prov.x - 65} 
                          y={prov.y - 28} 
                          width="130" 
                          height="18" 
                          rx="4" 
                          fill="#0f172a" 
                          className="shadow-md"
                        />
                        <text
                          x={prov.x}
                          y={prov.y - 17}
                          textAnchor="middle"
                          fill="#ffffff"
                          className="text-[8px] font-sans font-bold leading-none"
                        >
                          {prov.name}{activeMetricTab === 'composite' ? ` (${prov.compositeScore.toFixed(1)})` : ''}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Map Legend */}
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 px-3 py-2 rounded-xl text-[9px] font-mono space-y-1.5 shadow-2xs">
              <span className="font-extrabold text-slate-800 block text-[9.5px] border-b border-slate-100 pb-1">
                {activeMetricTab === 'composite' && "Map Key: Eco-Tourism Composite Score (0–100)"}
                {activeMetricTab === 'policy_tourism' && "Map Key: Tourism Dimension (Policy)"}
                {activeMetricTab === 'policy_conservation' && "Map Key: Conservation (Policy / EVIKA)"}
                {activeMetricTab === 'ibei_resource' && "Map Key: Resource Quality (IBEI)"}
                {activeMetricTab === 'mfbei_tourism' && "Map Key: Tourism Index (MFBEI)"}
              </span>
              <div className="flex flex-col gap-1 text-slate-600">
                {activeMetricTab === 'composite' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#059669]" />
                      <span>High Composite (≥ 70)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#4f46e5]" />
                      <span>Medium Composite (40–69)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0ea5e9]" />
                      <span>Low Composite (&lt; 40)</span>
                    </div>
                  </>
                )}
                {activeMetricTab === 'policy_tourism' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#059669]" />
                      <span>Management Plan (1.0)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#94a3b8]" />
                      <span>No Active Plan (0.0)</span>
                    </div>
                  </>
                )}
                {activeMetricTab === 'policy_conservation' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                      <span>High EVIKA Score (≥ 70%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#4f46e5]" />
                      <span>Medium EVIKA Score (40% - 69%)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0ea5e9]" />
                      <span>Low EVIKA Score (&lt; 40%)</span>
                    </div>
                  </>
                )}
                {activeMetricTab === 'ibei_resource' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#059669]" />
                      <span>High Resource Quality (≥ 0.20)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0d9488]" />
                      <span>Medium Resource Quality (0.10 - 0.19)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0ea5e9]" />
                      <span>Low Resource Quality (&lt; 0.10)</span>
                    </div>
                  </>
                )}
                {activeMetricTab === 'mfbei_tourism' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#d97706]" />
                      <span>High Tourism Activity (≥ 0.50)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#ea580c]" />
                      <span>Moderate Tourism Activity (0.20 - 0.49)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#475569]" />
                      <span>Low/No Active Tourism (&lt; 0.20)</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Prompt indicator */}
            <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-sans font-medium px-2.5 py-1 rounded-md">
              Click any node on the map to inspect regional data
            </div>
          </div>
        </div>

        {/* Right Column: Leaders / Top Performing Provinces (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex flex-col justify-between min-h-[460px]">
          
          {/* Leaders board based on selected metric */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-800 uppercase tracking-wider block">
                  Top Performing Provinces
                </span>
                <span className="text-[9px] text-slate-500 font-sans block">
                  Rankings based on active dimension map tab
                </span>
              </div>
              <span className="text-[8.5px] font-sans font-extrabold text-indigo-700 uppercase bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                Leaderboard
              </span>
            </div>

            <div className="space-y-2">
              {leadersList.map((leader, index) => {
                const isSelected = leader.id === selectedProvinceId;
                const leaderDetail = villageDataSummary.provinceDetails[leader.id];
                let displayVal = "";
                if (activeMetricTab === 'composite') displayVal = `${leader.compositeScore.toFixed(1)} COMPOSITE`;
                else if (activeMetricTab === 'policy_tourism') displayVal = leader.tourismDimensionPolicy === 1 ? "Management Plan" : "No Plan";
                else if (activeMetricTab === 'policy_conservation') displayVal = `${Math.round(leader.conservationDimensionPolicy * 100)}% EVIKA`;
                else if (activeMetricTab === 'ibei_resource') displayVal = leader.resourceQualityIBEI.toFixed(3);
                else displayVal = leader.tourismMFBEI.toFixed(3);

                return (
                  <button
                    key={leader.id}
                    onClick={() => setSelectedProvinceId(leader.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between transition-all text-xs cursor-pointer ${
                      isSelected 
                        ? 'bg-slate-900 text-white font-extrabold shadow-sm ring-1 ring-slate-800' 
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-100'
                    }`}
                  >
                    <span className="truncate flex items-center gap-2">
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-slate-800 text-sky-400' : 'bg-slate-200/70 text-slate-600'}`}>
                        #{index + 1}
                      </span>
                      <span className="truncate">{leader.name}</span>
                    </span>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      {leaderDetail?.quadrant && leaderDetail.quadrant !== 'Insufficient data' && (
                        <span className={`text-[8px] font-sans font-bold px-1.5 py-0.5 rounded uppercase tracking-tight truncate max-w-[100px] hidden sm:inline-block ${
                          isSelected ? 'bg-slate-800 text-emerald-300 border border-slate-700' : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                        }`}>
                          {leaderDetail.quadrant}
                        </span>
                      )}
                      <span className={`font-mono font-bold text-[10.5px] ${isSelected ? 'text-sky-300' : 'text-slate-800'}`}>
                        {displayVal}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[9.5px] text-slate-400 font-sans italic bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 mt-4">
            💡 Click any province in the leaderboard or on the map to inspect its full regional profile and metrics.
          </div>

        </div>
      </div>

      {/* Selected Province Detailed Bento Grid (Composite Anchor + 4 dimensions) */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
            Selected Province: <strong className="text-slate-800 font-serif italic text-xs">{selectedProvince.name}</strong> ({selectedProvince.island} Island Group)
          </span>
          <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-sky-700 shrink-0" />
              <span>Region Profile</span>
            </div>
          </div>
        </div>

        {/* The 5-Card Eco-tourism Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          
          {/* Card 1: Anchor Summary Card (Far Left) */}
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-4.5 rounded-2xl text-white flex flex-col justify-between space-y-3.5 shadow-sm hover:shadow-md transition-all">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-[9.5px] font-mono font-bold text-sky-400 uppercase tracking-wider block leading-tight">
                ECO-TOURISM COMPOSITE
              </span>
              <span className="text-[10px] font-mono font-extrabold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-md border border-amber-800/60">
                Rank #{getProvinceRank(selectedProvince.id, 'composite')}
              </span>
            </div>

            {/* Score Display */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-mono font-black text-white leading-none tracking-tight">
                  {selectedProvince.compositeScore.toFixed(1)}
                </span>
                <span className="text-sm font-mono font-semibold text-slate-400">
                  / 100
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans leading-tight">
                Multi-framework composite anchor index (Policy, EVIKA, IBEI, MFBEI).
              </p>
            </div>

            {/* Classification Tags & Village Stats */}
            <div className="space-y-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[8.5px] font-sans font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-900/90 text-sky-200 border border-sky-700/80">
                  {selectedVillageDetail.scaleTier}
                </span>
                {selectedVillageDetail.quadrant !== 'Insufficient data' && (
                  <span className="text-[8.5px] font-sans font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-900/90 text-emerald-200 border border-emerald-700/80">
                    {selectedVillageDetail.quadrant}
                  </span>
                )}
              </div>

              <div className="text-[11px] text-slate-200 font-sans leading-snug">
                {selectedVillageDetail.hasDataError ? (
                  <span className="text-rose-300 font-bold block">
                    ⚠️ Data anomaly: {selectedVillageDetail.tourismVillages} tourism &gt; {selectedVillageDetail.coastalVillages} coastal villages
                  </span>
                ) : (
                  <div>
                    <span className="font-bold text-white">
                      {selectedVillageDetail.sharePercentStr}
                    </span>
                    <span className="text-slate-300"> of coastal villages with tourism</span>
                    <span className="text-slate-400 text-[10px] block font-mono mt-0.5">
                      ({selectedVillageDetail.tourismVillages?.toLocaleString() ?? 'n/a'} of {selectedVillageDetail.coastalVillages?.toLocaleString() ?? 'n/a'} coastal villages)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Footnote Line */}
            <div className="border-t border-slate-800/80 pt-2 text-[8.5px] font-mono text-slate-400 leading-tight flex items-center justify-between">
              <span>
                Tertiles: ≤{villageDataSummary.t1Cut} / {villageDataSummary.t1Cut + 1}–{villageDataSummary.t2Cut} / ≥{villageDataSummary.t2Cut + 1} tourism villages
              </span>
              <span className="text-slate-300 font-bold shrink-0 ml-1">
                (N={villageDataSummary.N} of {villageDataSummary.totalProvinces})
              </span>
            </div>
          </div>
          
          {/* Box 1: Tourism Dimension (Policy) */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-3xs hover:shadow-2xs transition-shadow">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                  Tourism Dimension (Policy)
                </span>
                <span className="text-[9.5px] font-mono font-bold text-slate-400">
                  Rank #{getProvinceRank(selectedProvince.id, 'policy_tourism')}
                </span>
              </div>
              
              <div className="space-y-1.5">
                <div className={`p-2.5 rounded-xl border text-center ${getMetricColor(selectedProvince.tourismDimensionPolicy, 'policy_tourism')}`}>
                  <span className="text-[12px] font-serif font-black tracking-wide uppercase">
                    {selectedProvince.tourismDimensionPolicy === 1.0 ? 'Management Plan' : 'No Active Plan'}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-600 leading-normal font-sans">
                  Represents the presence of a structured sustainable tourism management plan as catalogued by the IIX Policy framework. ({selectedProvince.subscoreTourismPolicy.toFixed(1)} pts)
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-emerald-800 uppercase tracking-wider leading-none border-t border-slate-50 pt-2.5">
              <CompassIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>Policy Framework</span>
            </div>
          </div>

          {/* Box 2: Conservation Dimension / EVIKA Score (Policy) */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-3xs hover:shadow-2xs transition-shadow">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                  Conservation Score (Policy)
                </span>
                <span className="text-[9.5px] font-mono font-bold text-slate-400">
                  Rank #{getProvinceRank(selectedProvince.id, 'policy_conservation')}
                </span>
              </div>
              
              <div className="space-y-1.5">
                <div className={`p-2 rounded-xl border text-center flex flex-col items-center justify-center ${getMetricColor(selectedProvince.conservationDimensionPolicy, 'policy_conservation')}`}>
                  <span className="text-[16px] font-mono font-extrabold leading-none">
                    {selectedProvince.conservationDimensionPolicy > 0 
                      ? `${Math.round(selectedProvince.conservationDimensionPolicy * 100)}%` 
                      : '0.00%'}
                  </span>
                  <span className="text-[8.5px] uppercase font-bold tracking-wider block mt-1">
                    {selectedProvince.conservationDimensionPolicy >= 0.70 ? 'Gold Standard' 
                      : selectedProvince.conservationDimensionPolicy >= 0.40 ? 'Optimum' 
                      : selectedProvince.conservationDimensionPolicy > 0 ? 'Minimum' : 'No MPA'}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-600 leading-normal font-sans">
                  The EVIKA score evaluates Marine Protected Area (MPA) management effectiveness. ({selectedProvince.subscoreConservationEVIKA.toFixed(1)} pts)
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-indigo-850 uppercase tracking-wider leading-none border-t border-slate-50 pt-2.5">
              <Shield className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
              <span>EVIKA Evaluation</span>
            </div>
          </div>

          {/* Box 3: Marine Resource Quality (IBEI) */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-3xs hover:shadow-2xs transition-shadow">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                  Resource Quality (IBEI)
                </span>
                <span className="text-[9.5px] font-mono font-bold text-slate-400">
                  Rank #{getProvinceRank(selectedProvince.id, 'ibei_resource')}
                </span>
              </div>
              
              <div className="space-y-1.5">
                <div className={`p-2 rounded-xl border text-center flex flex-col items-center justify-center ${getMetricColor(selectedProvince.resourceQualityIBEI, 'ibei_resource')}`}>
                  <span className="text-[16px] font-mono font-extrabold leading-none">
                    {selectedProvince.resourceQualityIBEI.toFixed(4)}
                  </span>
                  <span className="text-[8.5px] uppercase font-bold tracking-wider block mt-1">
                    {selectedProvince.resourceQualityIBEI >= 0.20 ? 'High Conservation' 
                      : selectedProvince.resourceQualityIBEI >= 0.10 ? 'Medium Quality' 
                      : 'Low Protection'}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-600 leading-normal font-sans">
                  Bappenas index tracking coral, mangrove, and seagrass canopy health. ({selectedProvince.subscoreResourceIBEI.toFixed(1)} pts)
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-teal-800 uppercase tracking-wider leading-none border-t border-slate-50 pt-2.5">
              <TreePine className="h-3.5 w-3.5 shrink-0 text-teal-600" />
              <span>Bappenas Blue Index</span>
            </div>
          </div>

          {/* Box 4: Marine Tourism Index (MFBEI) */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-3xs hover:shadow-2xs transition-shadow">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                  Tourism Index (MFBEI)
                </span>
                <span className="text-[9.5px] font-mono font-bold text-slate-400">
                  Rank #{getProvinceRank(selectedProvince.id, 'mfbei_tourism')}
                </span>
              </div>
              
              <div className="space-y-1.5">
                <div className={`p-2 rounded-xl border text-center flex flex-col items-center justify-center ${getMetricColor(selectedProvince.tourismMFBEI, 'mfbei_tourism')}`}>
                  <span className="text-[16px] font-mono font-extrabold leading-none">
                    {selectedProvince.tourismMFBEI.toFixed(4)}
                  </span>
                  <span className="text-[8.5px] uppercase font-bold tracking-wider block mt-1">
                    {selectedProvince.tourismMFBEI >= 0.50 ? 'Primary Destination' 
                      : selectedProvince.tourismMFBEI >= 0.20 ? 'Active Cluster' 
                      : 'Developing'}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-600 leading-normal font-sans">
                  The Marine & Fisheries Blue Economy Index (MFBEI) maritime tourism metric. ({selectedProvince.subscoreTourismMFBEI.toFixed(1)} pts)
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-amber-800 uppercase tracking-wider leading-none border-t border-slate-50 pt-2.5">
              <Star className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span>MFBEI Marine Tourism</span>
            </div>
          </div>

        </div>
      </div>

      {/* Methodological Context Cards */}
      <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-6 shadow-3xs">
        <div className="flex items-center justify-between border-b border-slate-150 pb-2.5">
          <span className="text-[10px] font-mono font-bold text-indigo-900 uppercase tracking-wider block leading-none">
            Framework Integration & Methodologies
          </span>
          <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
            Methodology Profile
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
          <div className="space-y-2">
            <h5 className="font-serif font-extrabold text-slate-800 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-sky-700" />
              Policy Framework (IIX Capital)
            </h5>
            <p>
              The <strong>Policy Methodology (IIX)</strong> developed by the IIX Foundation tracks absolute sustainability standards. In the Tourism Dimension, it separates provinces with active, audited sustainable tourism plans (1.0) from those with none (0.0). In the Conservation Dimension, it implements direct <strong>EVIKA (Evaluasi Efektivitas Pengelolaan Kawasan Konservasi)</strong> scores, classifying Marine Protected Area (MPA) management into Gold Standard (≥70%), Silver (40%-69%), and Bronze (&lt;40%) based on resource governance and biodiversity results.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-serif font-extrabold text-slate-800 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-emerald-700" />
              IBEI & MFBEI (Bappenas & KKP)
            </h5>
            <p>
              The <strong>Indonesia Blue Economy Index (IBEI)</strong>, designed by Bappenas, tracks structural transition parameters. Its <em>Resource Quality & Conservation</em> dimension represents high-fidelity composite maps of coral reef, mangrove, and seagrass canopy health. The <strong>Marine & Fisheries Blue Economy Index (MFBEI)</strong> maps regional economic engagement, quantifying how many coastal villages actively tap into marine-based tourism as a primary livelihood multiplier.
            </p>
          </div>
        </div>

        {/* Subsection 1: Eco-Tourism Composite Score */}
        <div className="space-y-4 border-t border-slate-200 pt-5">
          <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
            <Compass className="h-4.5 w-4.5 text-sky-700 shrink-0" />
            <h4 className="text-base font-serif font-extrabold text-slate-800">
              Eco-Tourism Composite Score
            </h4>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            The composite score summarizes four independent indicators of eco-tourism and marine protection capacity into a single 0–100 value per province. It is a descriptive summary of indicator coverage, not a ranking of tourism potential or investment attractiveness.
          </p>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-800 font-sans block">
              Components and weights:
            </span>
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-3xs">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/90 text-slate-700 font-mono text-[10.5px] uppercase tracking-wider border-b border-slate-200">
                    <th className="py-2.5 px-3.5 font-bold">Component</th>
                    <th className="py-2.5 px-3.5 font-bold">Source</th>
                    <th className="py-2.5 px-3.5 font-bold">Max points</th>
                    <th className="py-2.5 px-3.5 font-bold">Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-700 text-xs">
                  <tr>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-900">Tourism Dimension</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">IIX Policy framework</td>
                    <td className="py-2.5 px-3.5 font-mono font-bold text-sky-800">33.333</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Binary: 33.333 if a structured sustainable tourism management plan is present, 0 if absent</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-900">Conservation Score (EVIKA)</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Policy MPA evaluation</td>
                    <td className="py-2.5 px-3.5 font-mono font-bold text-sky-800">16.666</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Continuous: (EVIKA % ÷ 100) × 16.666</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-900">Resource Quality (IBEI)</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Bappenas Blue Index</td>
                    <td className="py-2.5 px-3.5 font-mono font-bold text-sky-800">16.666</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Tiered: High 16.666 / Medium 11.111 / Low 5.555</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3.5 font-semibold text-slate-900">Tourism Index (MFBEI)</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Marine & Fisheries Blue Economy Index</td>
                    <td className="py-2.5 px-3.5 font-mono font-bold text-sky-800">33.333</td>
                    <td className="py-2.5 px-3.5 text-slate-600 font-sans">Tiered: High (≥ 0.50) 33.333 / Medium 22.222 / Low 11.111</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            Worked example — Bali: a management plan is present (33.333), EVIKA is 39% (6.500), resource quality is Medium (11.111), and the tourism index is 0.1500, placing it in the low tier (11.111). Total: 62.1 of 100.
          </p>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            Weighting reflects an analytic judgment that management capacity and tourism activity are the primary axes of eco-tourism readiness, with conservation effectiveness and habitat quality as secondary. The weights are not derived from statistical analysis of outcomes.
          </p>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            Where a component is unavailable, it contributes 0 and the province is marked &quot;incomplete data.&quot; Such provinces are not comparable to fully scored provinces and should not be read as low performers.
          </p>
        </div>

        {/* Subsection 2: Coastal Tourism Village Metrics */}
        <div className="space-y-4 border-t border-slate-200 pt-5">
          <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
            <TreePine className="h-4.5 w-4.5 text-emerald-700 shrink-0" />
            <h4 className="text-base font-serif font-extrabold text-slate-800">
              Coastal Tourism Village Metrics
            </h4>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            Village data is drawn from the Territory tab of the Indonesia Blue Economy Index and joined to provinces by identifier. Three measures are derived.
          </p>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            <strong className="text-slate-900 font-semibold">Tourism village share</strong> — the proportion of a province&apos;s coastal villages engaged in tourism: coastal tourism villages ÷ coastal villages × 100. This measures how tourism-oriented a coastline is, not how much tourism occurs. Provinces with no recorded coastal villages are shown as &quot;n/a&quot; and excluded from ranking.
          </p>

          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            <strong className="text-slate-900 font-semibold">Scale tier</strong> — provinces are divided into tertiles by absolute count of coastal tourism villages: High, Moderate, or Low tourism volume. Current cut points: <span className="font-mono font-bold text-sky-800">≤{villageDataSummary.t1Cut} / {villageDataSummary.t1Cut + 1}–{villageDataSummary.t2Cut} / ≥{villageDataSummary.t2Cut + 1}</span>, calculated across <span className="font-mono font-bold text-sky-800">{villageDataSummary.N}</span> provinces with valid data. Cut points recompute whenever the Territory dataset changes.
          </p>

          <div className="space-y-2">
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              <strong className="text-slate-900 font-semibold">Quadrant</strong> — share and scale are crossed, splitting share at the median (<span className="font-mono font-bold text-emerald-800">{villageDataSummary.medianShare.toFixed(1)}%</span>):
            </p>

            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700 font-sans">
              <li>
                <em className="font-semibold text-slate-900">Established tourism coast</em> — high share, high volume
              </li>
              <li>
                <em className="font-semibold text-slate-900">Concentrated / small coastline</em> — high share, low volume
              </li>
              <li>
                <em className="font-semibold text-slate-900">Large coastline, low tourism penetration</em> — low share, high volume
              </li>
              <li>
                <em className="font-semibold text-slate-900">Minimal tourism activity</em> — low share, low volume
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
