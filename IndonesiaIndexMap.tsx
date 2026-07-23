import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Map, 
  Layers, 
  Scale, 
  Activity, 
  Award, 
  TrendingUp, 
  BookOpen, 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  SlidersHorizontal, 
  HelpCircle, 
  FileSpreadsheet,
  Globe,
  Info,
  ChevronRight,
  TrendingDown,
  Users,
  Anchor,
  Fish,
  Building,
  Coins,
  Percent,
  Flag,
  Target,
  Clock,
  Palmtree,
  Filter,
  TreePine,
  Compass
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip, 
  Legend, 
  Cell, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar
} from 'recharts';

import { evikaAreas } from '../data/evikaData';

export interface ProvinceData {
  id: string;
  name: string;
  policy: number;
  ecology: number;
  economy: number;
  social: number;
  island: 'Sumatra' | 'Java' | 'Kalimantan' | 'Sulawesi' | 'Bali & Nusa Tenggara' | 'Maluku' | 'Papua';
  x: number; // custom SVG relative coordinate x (0-1000)
  y: number; // custom SVG relative coordinate y (0-450)
  labelOffset?: { dx: number; dy: number };
  subdimensions: Record<string, number>;
  composite?: number;
}

export const ibeiPerformanceLabels: Record<string, { label: string; bgClass: string }> = {
  aceh: { label: "Environmental Pressure", bgClass: "bg-amber-100 text-amber-800 border border-amber-200" },
  north_sumatera: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  south_sumatera: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  west_sumatera: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  bengkulu: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  riau: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  riau_islands: { label: "Environmental Pressure", bgClass: "bg-amber-100 text-amber-800 border border-amber-200" },
  jambi: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  lampung: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  bangka_belitung: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  west_kalimantan: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  east_kalimantan: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  south_kalimantan: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  central_kalimantan: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  north_kalimantan: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  banten: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  jakarta: { label: "High Impact Potential", bgClass: "bg-indigo-100 text-indigo-800 border border-indigo-200" },
  west_java: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  central_java: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  yogyakarta: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  east_java: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  bali: { label: "High Impact Potential", bgClass: "bg-indigo-100 text-indigo-800 border border-indigo-200" },
  east_nusa_tenggara: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  west_nusa_tenggara: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  gorontalo: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  west_sulawesi: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  central_sulawesi: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  north_sulawesi: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  southeast_sulawesi: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  south_sulawesi: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  north_maluku: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  maluku: { label: "Balanced Performance", bgClass: "bg-emerald-100 text-emerald-800 border border-emerald-200" },
  west_papua: { label: "Underutilized Natural Capital", bgClass: "bg-teal-100 text-teal-800 border border-teal-200" },
  papua: { label: "High Growth Potential", bgClass: "bg-sky-100 text-sky-800 border border-sky-200" },
  central_papua: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  south_papua: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
  southwest_papua: { label: "Intervention Required", bgClass: "bg-rose-100 text-rose-800 border border-rose-200" },
};

export const ibeiPerformanceDescriptions: Record<string, string> = {
  "Balanced Performance": "Positioned to become regional centers of excellence for sustainable blue economy, and potential areas to build high-value marine service sectors.",
  "Underutilized Natural Capital": "Strong natural assets not yet matched by economic returns. Requiring increased investment in the blue economy and community capacity building.",
  "High Impact Potential": "Economic engine with low environmental and social scores. Signaling strong SDG alignment and high impact returns for investments.",
  "High Growth Potential": "Strong social foundation with low economic and environmental base. Early-stage capital, enabling infrastructure, and market linkages can convert community readiness into blue economy value.",
  "Potential Environmental Pressure": "Growth is outpacing sustainability. Requires tighter environmental enforcement, investment in ecosystem restoration, and fiscal incentives to shift industry toward sustainable practices.",
  "Environmental Pressure": "Growth is outpacing sustainability. Requires tighter environmental enforcement, investment in ecosystem restoration, and fiscal incentives to shift industry toward sustainable practices.",
  "Intervention Required": "Below average across all pillars. Requires government and NGO action to strengthen governance, core infrastructure, and capacity building.",
};

// Subdimension descriptions and color theme configurations matching visual mappings
export const subdimensionConfigs: Record<string, { title: string; desc: string; color: string; bgColor: string }> = {
  marine_policy: {
    title: 'Marine Policy',
    desc: 'Strength of coastal zone regulations (RZWP3K), maritime planning cohesion, and formal smallholder protection decrees.',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50 border-purple-200'
  },
  blue_carbon: {
    title: 'Blue Carbon',
    desc: 'Ecosystem carbon stock density of mangrove forest biomass and seagrass beds.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  habitat_quality: {
    title: 'Habitat Quality',
    desc: 'Average canopy coverage and quality index of critical coral, mangrove, and seagrass habitats.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  biodiversity: {
    title: 'Biodiversity',
    desc: 'Conservation index tracking key threatened species and representative marine protected areas.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  captured_fisheries: {
    title: 'Capture Fisheries',
    desc: 'Total wild-caught landing volumes, regional resource capacities, and sustainability quotas.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  marine_culture: {
    title: 'Mariculture',
    desc: 'Farmed seaweed, marine cages, and coastal aquaculture production volumes and diversity.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  coastal_surveillance: {
    title: 'Coastal Surveillance',
    desc: 'Disaster warning systems, community watch groups, safety equipment, and resolution of spatial zoning disputes.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  marine_plastic: {
    title: 'Marine Plastic Waste Management',
    desc: 'Annual beach cleanup rates, municipal plastic management, and local seawater quality indexes.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  fisheries_economy_status: {
    title: 'Fisheries Economy Status',
    desc: 'Fisherman Exchange Rate (NTN), export value of fisheries, and marine sector GRDP contributions.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  tourism: {
    title: 'Tourism',
    desc: 'Marine tourism visits and count of coastal villages actively utilizing marine tourism.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  fisheries_infrastructure: {
    title: 'Fisheries Infrastructure',
    desc: 'Fishing vessels count and fishing port facilities per province.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  fisheries_aquaculture_revenue: {
    title: 'Fisheries & Aquaculture Revenue',
    desc: 'Economic income generated from wild-capture and aquaculture sectors.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  socio_governance: {
    title: 'Socio-Governance Index',
    desc: 'Gender Empowerment Index (IDG) and general Human Development Index (HDI).',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  },
  marine_education: {
    title: 'Marine Education',
    desc: 'Specialized high schools and universities offering marine or fisheries programs.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  },
  social_capital: {
    title: 'Social Capital',
    desc: 'Community patrol watch groups (Pokmaswas) and local conservation action groups.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  }
};

// IBEI Subdimension configurations
export const ibeiSubdimensionConfigs: Record<string, { title: string; desc: string; color: string; bgColor: string }> = {
  capture_fisheries: {
    title: 'Capture Fisheries & Aquaculture',
    desc: 'Development index of wild-capture landings and aquaculture farming productivity.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  marine_industry: {
    title: 'Marine-based Industry',
    desc: 'Local marine-related manufacturing, processing, and industrial base strength.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  trade_transport: {
    title: 'Trade, Transport & Logistics',
    desc: 'Maritime logistics, shipping connectivity, and trade flows.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  marine_tourism: {
    title: 'Marine-based Tourism',
    desc: 'Visits and activities related to coastal and marine-based tourism.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  technology: {
    title: 'Industrial Fishing',
    desc: 'Count of modern, high-capacity fishing vessels above 30 Gross Tonnage.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  governance: {
    title: 'Fish Auction Places (TPI)',
    desc: 'Availability of fishing ports equipped with Fish Auction Places (TPI).',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  resource_quality: {
    title: 'Marine Resource Quality & Conservation',
    desc: 'Health indexes of coastal habitats, marine protected areas coverage, and ecological preservation.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  renewable_energy: {
    title: 'Renewable Energy',
    desc: 'Tidal, offshore wind, and solar-power development in coastal territories.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  welfare: {
    title: 'Welfare',
    desc: 'Livelihood security, income inequality reduction, and direct social safety nets for coastal communities.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  },
  education: {
    title: 'Education',
    desc: 'Literacy, high school completion, and ocean literacy training in coastal villages.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  },
  health: {
    title: 'Health',
    desc: 'Public health access, clean water availability, and sanitation infrastructure in coastal zones.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  }
};

// Map score value to a high-fidelity category range string if displaying subdimensions
export const formatProvinceScore = (score: number, dim: string): string => {
  if (dim === 'tourism' || dim === 'fisheries' || dim === 'aquaculture' || dim === 'conservation') {
    if (dim === 'tourism') {
      return score === 1.0 ? 'Comprehensive Planning Active' : 'No Active Plans Logged';
    }
    if (dim === 'conservation') {
      if (score === 0.0) return 'No Designated Area / No Data';
      const pct = (score * 100).toFixed(0);
      if (score >= 0.85) return `Gold (Sustainable) - ${pct}%`;
      if (score >= 0.50) return `Silver (Optimum) - ${pct}%`;
      return `Bronze (Minimum) - ${pct}%`;
    }
    return 'Blank / Under Development';
  }
  if (dim === 'composite' || dim === 'policy' || dim === 'ecology' || dim === 'economy' || dim === 'social' || dim === 'economic' || dim === 'environmental') {
    return score.toFixed(3);
  }
  if (score >= 0.8) return "0.7 - 1.0";
  if (score >= 0.65) return "0.65 - 0.7";
  if (score >= 0.6) return "0.6 - 0.65";
  if (score >= 0.55) return "0.55 - 0.6";
  if (score >= 0.5) return "0.5 - 0.55";
  if (score >= 0.45) return "0.45 - 0.5";
  if (score >= 0.4) return "0.4 - 0.45";
  if (score >= 0.35) return "0.35 - 0.4";
  if (score >= 0.3) return "0.3 - 0.35";
  return "0 - 0.3";
};

// Resolve custom subdimension or core dimension score
export const getProvinceScore = (p: any, dim: string, framework: 'mfbei' | 'ibei' | 'policy' = 'mfbei', villageSector: 'fisheries' | 'aquaculture' | 'tourism' = 'fisheries'): number => {
  if (dim === 'composite') {
    return p.composite ?? 0.5;
  }
  if (framework === 'mfbei') {
    if (dim === 'policy' || dim === 'ecology' || dim === 'economy' || dim === 'social') {
      return p[dim] ?? 0.15;
    }
  } else if (framework === 'ibei') {
    if (dim === 'economic' || dim === 'environmental' || dim === 'social') {
      return p[dim] ?? 0.15;
    }
  } else { // framework === 'policy'
    if (dim === 'coastal_village') {
      const stats = coastalVillageStats[p.id];
      if (!stats || stats.totalCoastalVillages <= 0) return 0;
      let secCount = 0;
      if (villageSector === 'fisheries') secCount = stats.fisheryVillages || 0;
      else if (villageSector === 'aquaculture') secCount = stats.aquacultureVillages || 0;
      else if (villageSector === 'tourism') secCount = stats.marineTourismVillages || 0;
      return (secCount / stats.totalCoastalVillages);
    }
    if (dim === 'tourism' || dim === 'fisheries' || dim === 'aquaculture' || dim === 'conservation') {
      return p[dim] ?? 0.0;
    }
  }
  return p.subdimensions?.[dim] ?? 0.15;
};

// Data directly extracted from the provided screenshot
export const provincesData: ProvinceData[] = [
  // Sumatra (x: 80 - 250, y: 80 - 280)
  { id: 'aceh', name: 'Aceh', policy: 0.550, ecology: 0.280, economy: 0.550, social: 0.550, island: 'Sumatra', x: 80, y: 80, labelOffset: { dx: -30, dy: -10 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.575, tourism: 0.625, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.525, socio_governance: 0.850, marine_education: 0.475, social_capital: 0.575 } },
  { id: 'north_sumatera', name: 'North Sumatera', policy: 0.640, ecology: 0.370, economy: 0.450, social: 0.450, island: 'Sumatra', x: 115, y: 115, labelOffset: { dx: -45, dy: 0 }, subdimensions: { marine_policy: 0.625, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.525, captured_fisheries: 0.425, marine_culture: 0.150, coastal_surveillance: 0.375, marine_plastic: 0.475, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.475 } },
  { id: 'west_sumatera', name: 'West Sumatera', policy: 0.460, ecology: 0.280, economy: 0.500, social: 0.510, island: 'Sumatra', x: 140, y: 165, labelOffset: { dx: -45, dy: 0 }, subdimensions: { marine_policy: 0.475, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.475, fisheries_economy_status: 0.525, tourism: 0.625, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.475, socio_governance: 0.850, marine_education: 0.425, social_capital: 0.525 } },
  { id: 'riau', name: 'Riau', policy: 0.640, ecology: 0.270, economy: 0.380, social: 0.380, island: 'Sumatra', x: 175, y: 145, subdimensions: { marine_policy: 0.625, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.375, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.325, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.375 } },
  { id: 'riau_islands', name: 'Riau Islands', policy: 0.600, ecology: 0.340, economy: 0.520, social: 0.520, island: 'Sumatra', x: 215, y: 110, labelOffset: { dx: 15, dy: -10 }, subdimensions: { marine_policy: 0.625, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.525, tourism: 0.625, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.475, socio_governance: 0.850, marine_education: 0.425, social_capital: 0.525 } },
  { id: 'jambi', name: 'Jambi', policy: 0.550, ecology: 0.140, economy: 0.370, social: 0.370, island: 'Sumatra', x: 185, y: 185, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.150, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.375, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.325, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.375 } },
  { id: 'bengkulu', name: 'Bengkulu', policy: 0.550, ecology: 0.200, economy: 0.360, social: 0.370, island: 'Sumatra', x: 175, y: 225, labelOffset: { dx: -35, dy: 10 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.375, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.375, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.325, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.375 } },
  { id: 'south_sumatera', name: 'South Sumatera', policy: 0.460, ecology: 0.280, economy: 0.400, social: 0.400, island: 'Sumatra', x: 210, y: 215, subdimensions: { marine_policy: 0.475, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.475, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'bangka_belitung', name: 'Bangka Belitung Islands', policy: 0.590, ecology: 0.260, economy: 0.330, social: 0.330, island: 'Sumatra', x: 255, y: 185, labelOffset: { dx: 15, dy: -5 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.325, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.325 } },
  { id: 'lampung', name: 'Lampung', policy: 0.680, ecology: 0.240, economy: 0.430, social: 0.430, island: 'Sumatra', x: 235, y: 260, labelOffset: { dx: -15, dy: 15 }, subdimensions: { marine_policy: 0.675, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.375, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },

  // Java (x: 250 - 450, y: 310 - 360)
  { id: 'banten', name: 'Banten', policy: 0.590, ecology: 0.240, economy: 0.410, social: 0.410, island: 'Java', x: 255, y: 315, labelOffset: { dx: -25, dy: 15 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.375, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.850, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'jakarta', name: 'Jakarta', policy: 0.590, ecology: 0.270, economy: 0.470, social: 0.470, island: 'Java', x: 285, y: 310, labelOffset: { dx: 0, dy: -12 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.850, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.475 } },
  { id: 'west_java', name: 'West Java', policy: 0.910, ecology: 0.330, economy: 0.520, social: 0.530, island: 'Java', x: 305, y: 322, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.850, fisheries_economy_status: 0.525, tourism: 0.625, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.475, socio_governance: 0.850, marine_education: 0.425, social_capital: 0.525 } },
  { id: 'central_java', name: 'Central Java', policy: 0.420, ecology: 0.360, economy: 0.560, social: 0.581, island: 'Java', x: 350, y: 325, subdimensions: { marine_policy: 0.425, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.525, captured_fisheries: 0.425, marine_culture: 0.150, coastal_surveillance: 0.375, marine_plastic: 0.850, fisheries_economy_status: 0.575, tourism: 0.625, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.525, socio_governance: 0.850, marine_education: 0.450, social_capital: 0.575 } },
  { id: 'yogyakarta', name: 'Yogyakarta', policy: 0.910, ecology: 0.150, economy: 0.450, social: 0.450, island: 'Java', x: 360, y: 345, labelOffset: { dx: -15, dy: 15 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.325, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.450 } },
  { id: 'east_java', name: 'East Java', policy: 0.909, ecology: 0.406, economy: 0.675, social: 0.641, island: 'Java', x: 405, y: 325, labelOffset: { dx: 15, dy: -10 }, subdimensions: { marine_policy: 0.425, blue_carbon: 0.425, habitat_quality: 0.425, biodiversity: 0.625, captured_fisheries: 0.525, marine_culture: 0.425, coastal_surveillance: 0.375, marine_plastic: 0.850, fisheries_economy_status: 0.850, tourism: 0.625, fisheries_aquaculture_revenue: 0.525, fisheries_infrastructure: 0.850, socio_governance: 0.850, marine_education: 0.850, social_capital: 0.850 } },

  // Kalimantan (x: 310 - 430, y: 100 - 220)
  { id: 'west_kalimantan', name: 'West Kalimantan', policy: 1.000, ecology: 0.320, economy: 0.420, social: 0.420, island: 'Kalimantan', x: 325, y: 175, labelOffset: { dx: -45, dy: 0 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.475, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'central_kalimantan', name: 'Central Kalimantan', policy: 0.520, ecology: 0.190, economy: 0.430, social: 0.420, island: 'Kalimantan', x: 370, y: 195, subdimensions: { marine_policy: 0.525, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.325, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.475, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.350, social_capital: 0.425 } },
  { id: 'south_kalimantan', name: 'South Kalimantan', policy: 0.910, ecology: 0.250, economy: 0.430, social: 0.440, island: 'Kalimantan', x: 410, y: 210, labelOffset: { dx: 15, dy: 15 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.425, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'east_kalimantan', name: 'East Kalimantan', policy: 1.000, ecology: 0.320, economy: 0.430, social: 0.430, island: 'Kalimantan', x: 415, y: 150, labelOffset: { dx: 35, dy: -10 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.475, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'north_kalimantan', name: 'North Kalimantan', policy: 0.860, ecology: 0.250, economy: 0.310, social: 0.310, island: 'Kalimantan', x: 415, y: 105, labelOffset: { dx: 0, dy: -12 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.325, fisheries_economy_status: 0.150, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.325 } },

  // Sulawesi (x: 470 - 580, y: 110 - 240)
  { id: 'west_sulawesi', name: 'West Sulawesi', policy: 0.280, ecology: 0.180, economy: 0.330, social: 0.340, island: 'Sulawesi', x: 480, y: 185, labelOffset: { dx: -35, dy: -5 }, subdimensions: { marine_policy: 0.150, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.325, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.325, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.325 } },
  { id: 'south_sulawesi', name: 'South Sulawesi', policy: 0.610, ecology: 0.450, economy: 0.616, social: 0.578, island: 'Sulawesi', x: 495, y: 225, labelOffset: { dx: -25, dy: 15 }, subdimensions: { marine_policy: 0.625, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.625, captured_fisheries: 0.525, marine_culture: 0.425, coastal_surveillance: 0.375, marine_plastic: 0.375, fisheries_economy_status: 0.625, tourism: 0.625, fisheries_aquaculture_revenue: 0.525, fisheries_infrastructure: 0.525, socio_governance: 0.850, marine_education: 0.475, social_capital: 0.575 } },
  { id: 'central_sulawesi', name: 'Central Sulawesi', policy: 0.730, ecology: 0.380, economy: 0.450, social: 0.460, island: 'Sulawesi', x: 515, y: 165, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.525, captured_fisheries: 0.425, marine_culture: 0.150, coastal_surveillance: 0.375, marine_plastic: 0.375, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.475 } },
  { id: 'southeast_sulawesi', name: 'Southeast Sulawesi', policy: 0.640, ecology: 0.290, economy: 0.400, social: 0.400, island: 'Sulawesi', x: 540, y: 205, labelOffset: { dx: 30, dy: 10 }, subdimensions: { marine_policy: 0.625, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.325, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'gorontalo', name: 'Gorontalo', policy: 0.730, ecology: 0.220, economy: 0.380, social: 0.380, island: 'Sulawesi', x: 525, y: 130, labelOffset: { dx: 0, dy: -12 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.375, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.375, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.325, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.375 } },
  { id: 'north_sulawesi', name: 'North Sulawesi', policy: 0.730, ecology: 0.340, economy: 0.460, social: 0.470, island: 'Sulawesi', x: 565, y: 110, labelOffset: { dx: 35, dy: -5 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.475 } },

  // Bali & Nusa Tenggara (x: 440 - 560, y: 330 - 360)
  { id: 'bali', name: 'Bali', policy: 0.550, ecology: 0.300, economy: 0.420, social: 0.420, island: 'Bali & Nusa Tenggara', x: 445, y: 335, labelOffset: { dx: -5, dy: 15 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.425, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.350, social_capital: 0.425 } },
  { id: 'west_nusa_tenggara', name: 'West Nusa Tenggara', policy: 0.590, ecology: 0.310, economy: 0.400, social: 0.400, island: 'Bali & Nusa Tenggara', x: 485, y: 340, labelOffset: { dx: 0, dy: 15 }, subdimensions: { marine_policy: 0.575, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'east_nusa_tenggara', name: 'East Nusa Tenggara', policy: 0.730, ecology: 0.440, economy: 0.450, social: 0.440, island: 'Bali & Nusa Tenggara', x: 545, y: 345, labelOffset: { dx: 15, dy: 15 }, subdimensions: { marine_policy: 0.850, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.575, captured_fisheries: 0.475, marine_culture: 0.425, coastal_surveillance: 0.375, marine_plastic: 0.375, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },

  // Maluku (x: 610 - 670, y: 120 - 220)
  { id: 'north_maluku', name: 'North Maluku', policy: 0.460, ecology: 0.310, economy: 0.400, social: 0.420, island: 'Maluku', x: 625, y: 125, labelOffset: { dx: 35, dy: -10 }, subdimensions: { marine_policy: 0.475, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.425, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.375, socio_governance: 0.850, marine_education: 0.325, social_capital: 0.425 } },
  { id: 'maluku', name: 'Maluku', policy: 0.640, ecology: 0.610, economy: 0.450, social: 0.460, island: 'Maluku', x: 650, y: 200, labelOffset: { dx: 30, dy: 10 }, subdimensions: { marine_policy: 0.625, blue_carbon: 0.850, habitat_quality: 0.625, biodiversity: 0.850, captured_fisheries: 0.850, marine_culture: 0.425, coastal_surveillance: 0.375, marine_plastic: 0.375, fisheries_economy_status: 0.475, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.425, socio_governance: 0.850, marine_education: 0.375, social_capital: 0.475 } },

  // Papua (x: 690 - 840, y: 150 - 260)
  { id: 'southwest_papua', name: 'Southwest Papua', policy: 0.510, ecology: 0.105, economy: 0.140, social: 0.140, island: 'Papua', x: 690, y: 155, labelOffset: { dx: -45, dy: -10 }, subdimensions: { marine_policy: 0.525, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.150, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.150, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.150 } },
  { id: 'west_papua', name: 'West Papua', policy: 0.290, ecology: 0.435, economy: 0.290, social: 0.290, island: 'Papua', x: 715, y: 175, labelOffset: { dx: -25, dy: 15 }, subdimensions: { marine_policy: 0.150, blue_carbon: 0.425, habitat_quality: 0.425, biodiversity: 0.575, captured_fisheries: 0.475, marine_culture: 0.425, coastal_surveillance: 0.375, marine_plastic: 0.375, fisheries_economy_status: 0.150, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.850, marine_education: 0.150, social_capital: 0.150 } },
  { id: 'papua', name: 'Papua', policy: 0.000, ecology: 0.330, economy: 0.330, social: 0.350, island: 'Papua', x: 805, y: 195, labelOffset: { dx: 30, dy: -10 }, subdimensions: { marine_policy: 0.150, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.475, captured_fisheries: 0.375, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.325, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.425, marine_education: 0.150, social_capital: 0.325 } },
  { id: 'central_papua', name: 'Central Papua', policy: 0.000, ecology: 0.014, economy: 0.090, social: 0.090, island: 'Papua', x: 775, y: 215, labelOffset: { dx: -10, dy: 15 }, subdimensions: { marine_policy: 0.150, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.150, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.150, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.150, marine_education: 0.150, social_capital: 0.150 } },
  { id: 'south_papua', name: 'South Papua', policy: 0.000, ecology: 0.060, economy: 0.070, social: 0.089, island: 'Papua', x: 805, y: 245, labelOffset: { dx: 15, dy: 15 }, subdimensions: { marine_policy: 0.150, blue_carbon: 0.150, habitat_quality: 0.150, biodiversity: 0.150, captured_fisheries: 0.150, marine_culture: 0.150, coastal_surveillance: 0.150, marine_plastic: 0.375, fisheries_economy_status: 0.150, tourism: 0.150, fisheries_aquaculture_revenue: 0.150, fisheries_infrastructure: 0.150, socio_governance: 0.425, marine_education: 0.150, social_capital: 0.150 } }
];

export interface CoastalStats {
  totalCoastalVillages: number;
  totalVillages: number;
  fisheryVillages: number;
  marineFishermen: number;
  aquacultureVillages: number;
  aquacultureFarmers: number;
  marineTourismVillages: number;
  unitAquaculture: number;
  unitProcessing: number;
  unitCapture: number;
}

export const coastalVillageStats: Record<string, CoastalStats> = {
  aceh: { totalCoastalVillages: 718, totalVillages: 6513, fisheryVillages: 648, marineFishermen: 103990, aquacultureVillages: 276, aquacultureFarmers: 47100, marineTourismVillages: 117, unitAquaculture: 8175, unitProcessing: 526, unitCapture: 20404 },
  north_sumatera: { totalCoastalVillages: 426, totalVillages: 6113, fisheryVillages: 375, marineFishermen: 183839, aquacultureVillages: 85, aquacultureFarmers: 62639, marineTourismVillages: 87, unitAquaculture: 1045, unitProcessing: 457, unitCapture: 23388 },
  south_sumatera: { totalCoastalVillages: 21, totalVillages: 3285, fisheryVillages: 21, marineFishermen: 7118, aquacultureVillages: 13, aquacultureFarmers: 77454, marineTourismVillages: 1, unitAquaculture: 884, unitProcessing: 68, unitCapture: 1401 },
  west_sumatera: { totalCoastalVillages: 135, totalVillages: 1287, fisheryVillages: 129, marineFishermen: 52614, aquacultureVillages: 23, aquacultureFarmers: 80158, marineTourismVillages: 37, unitAquaculture: 924, unitProcessing: 495, unitCapture: 11183 },
  bengkulu: { totalCoastalVillages: 181, totalVillages: 1513, fisheryVillages: 144, marineFishermen: 16955, aquacultureVillages: 21, aquacultureFarmers: 15189, marineTourismVillages: 42, unitAquaculture: 508, unitProcessing: 388, unitCapture: 5552 },
  riau: { totalCoastalVillages: 245, totalVillages: 1870, fisheryVillages: 234, marineFishermen: 41682, aquacultureVillages: 59, aquacultureFarmers: 40711, marineTourismVillages: 47, unitAquaculture: 927, unitProcessing: 147, unitCapture: 11064 },
  riau_islands: { totalCoastalVillages: 370, totalVillages: 430, fisheryVillages: 354, marineFishermen: 129225, aquacultureVillages: 228, aquacultureFarmers: 13538, marineTourismVillages: 83, unitAquaculture: 3016, unitProcessing: 844, unitCapture: 24147 },
  jambi: { totalCoastalVillages: 27, totalVillages: 1586, fisheryVillages: 25, marineFishermen: 10269, aquacultureVillages: 1, aquacultureFarmers: 18708, marineTourismVillages: 1, unitAquaculture: 46, unitProcessing: 217, unitCapture: 1442 },
  lampung: { totalCoastalVillages: 237, totalVillages: 2654, fisheryVillages: 212, marineFishermen: 31745, aquacultureVillages: 68, aquacultureFarmers: 59858, marineTourismVillages: 81, unitAquaculture: 3192, unitProcessing: 987, unitCapture: 11540 },
  bangka_belitung: { totalCoastalVillages: 169, totalVillages: 393, fisheryVillages: 165, marineFishermen: 73836, aquacultureVillages: 58, aquacultureFarmers: 4062, marineTourismVillages: 61, unitAquaculture: 876, unitProcessing: 1057, unitCapture: 16082 },
  west_kalimantan: { totalCoastalVillages: 152, totalVillages: 2157, fisheryVillages: 152, marineFishermen: 62392, aquacultureVillages: 45, aquacultureFarmers: 61918, marineTourismVillages: 41, unitAquaculture: 949, unitProcessing: 439, unitCapture: 9654 },
  east_kalimantan: { totalCoastalVillages: 152, totalVillages: 1055, fisheryVillages: 141, marineFishermen: 64079, aquacultureVillages: 84, aquacultureFarmers: 48939, marineTourismVillages: 59, unitAquaculture: 4760, unitProcessing: 1862, unitCapture: 15080 },
  south_kalimantan: { totalCoastalVillages: 173, totalVillages: 2015, fisheryVillages: 163, marineFishermen: 39495, aquacultureVillages: 56, aquacultureFarmers: 31559, marineTourismVillages: 26, unitAquaculture: 1967, unitProcessing: 580, unitCapture: 11351 },
  central_kalimantan: { totalCoastalVillages: 40, totalVillages: 1577, fisheryVillages: 38, marineFishermen: 52762, aquacultureVillages: 20, aquacultureFarmers: 55644, marineTourismVillages: 12, unitAquaculture: 644, unitProcessing: 227, unitCapture: 4075 },
  north_kalimantan: { totalCoastalVillages: 64, totalVillages: 484, fisheryVillages: 53, marineFishermen: 27971, aquacultureVillages: 34, aquacultureFarmers: 22078, marineTourismVillages: 12, unitAquaculture: 2649, unitProcessing: 521, unitCapture: 6796 },
  banten: { totalCoastalVillages: 132, totalVillages: 1552, fisheryVillages: 117, marineFishermen: 42971, aquacultureVillages: 50, aquacultureFarmers: 41467, marineTourismVillages: 62, unitAquaculture: 1423, unitProcessing: 444, unitCapture: 10398 },
  jakarta: { totalCoastalVillages: 16, totalVillages: 267, fisheryVillages: 14, marineFishermen: 91632, aquacultureVillages: 10, aquacultureFarmers: 4959, marineTourismVillages: 10, unitAquaculture: 241, unitProcessing: 265, unitCapture: 3564 },
  west_java: { totalCoastalVillages: 220, totalVillages: 5957, fisheryVillages: 203, marineFishermen: 91299, aquacultureVillages: 128, aquacultureFarmers: 279844, marineTourismVillages: 105, unitAquaculture: 5540, unitProcessing: 649, unitCapture: 30326 },
  central_java: { totalCoastalVillages: 340, totalVillages: 8563, fisheryVillages: 293, marineFishermen: 189029, aquacultureVillages: 197, aquacultureFarmers: 231223, marineTourismVillages: 122, unitAquaculture: 12677, unitProcessing: 1372, unitCapture: 35012 },
  yogyakarta: { totalCoastalVillages: 33, totalVillages: 438, fisheryVillages: 32, marineFishermen: 5271, aquacultureVillages: 12, aquacultureFarmers: 56503, marineTourismVillages: 18, unitAquaculture: 319, unitProcessing: 57, unitCapture: 1402 },
  east_java: { totalCoastalVillages: 661, totalVillages: 8494, fisheryVillages: 586, marineFishermen: 217000, aquacultureVillages: 305, aquacultureFarmers: 205362, marineTourismVillages: 193, unitAquaculture: 8185, unitProcessing: 3660, unitCapture: 56017 },
  bali: { totalCoastalVillages: 177, totalVillages: 718, fisheryVillages: 156, marineFishermen: 77786, aquacultureVillages: 42, aquacultureFarmers: 23363, marineTourismVillages: 65, unitAquaculture: 1413, unitProcessing: 343, unitCapture: 13264 },
  east_nusa_tenggara: { totalCoastalVillages: 1019, totalVillages: 3538, fisheryVillages: 955, marineFishermen: 101181, aquacultureVillages: 245, aquacultureFarmers: 69491, marineTourismVillages: 164, unitAquaculture: 9339, unitProcessing: 564, unitCapture: 24849 },
  west_nusa_tenggara: { totalCoastalVillages: 298, totalVillages: 1180, fisheryVillages: 279, marineFishermen: 89183, aquacultureVillages: 147, aquacultureFarmers: 45349, marineTourismVillages: 111, unitAquaculture: 6957, unitProcessing: 998, unitCapture: 26929 },
  gorontalo: { totalCoastalVillages: 200, totalVillages: 732, fisheryVillages: 199, marineFishermen: 33273, aquacultureVillages: 53, aquacultureFarmers: 6418, marineTourismVillages: 37, unitAquaculture: 1064, unitProcessing: 149, unitCapture: 8196 },
  west_sulawesi: { totalCoastalVillages: 153, totalVillages: 650, fisheryVillages: 151, marineFishermen: 31061, aquacultureVillages: 49, aquacultureFarmers: 27679, marineTourismVillages: 31, unitAquaculture: 3379, unitProcessing: 248, unitCapture: 16587 },
  central_sulawesi: { totalCoastalVillages: 1021, totalVillages: 2022, fisheryVillages: 986, marineFishermen: 260449, aquacultureVillages: 271, aquacultureFarmers: 46065, marineTourismVillages: 175, unitAquaculture: 3709, unitProcessing: 402, unitCapture: 29782 },
  north_sulawesi: { totalCoastalVillages: 774, totalVillages: 1838, fisheryVillages: 723, marineFishermen: 113783, aquacultureVillages: 88, aquacultureFarmers: 32736, marineTourismVillages: 121, unitAquaculture: 513, unitProcessing: 165, unitCapture: 18790 },
  southeast_sulawesi: { totalCoastalVillages: 938, totalVillages: 2292, fisheryVillages: 904, marineFishermen: 148212, aquacultureVillages: 415, aquacultureFarmers: 44872, marineTourismVillages: 126, unitAquaculture: 9135, unitProcessing: 998, unitCapture: 38558 },
  south_sulawesi: { totalCoastalVillages: 521, totalVillages: 3060, fisheryVillages: 495, marineFishermen: 187282, aquacultureVillages: 369, aquacultureFarmers: 280361, marineTourismVillages: 117, unitAquaculture: 34416, unitProcessing: 1871, unitCapture: 50082 },
  north_maluku: { totalCoastalVillages: 946, totalVillages: 1209, fisheryVillages: 850, marineFishermen: 46150, aquacultureVillages: 107, aquacultureFarmers: 10475, marineTourismVillages: 89, unitAquaculture: 859, unitProcessing: 588, unitCapture: 19381 },
  maluku: { totalCoastalVillages: 1074, totalVillages: 1262, fisheryVillages: 1050, marineFishermen: 152725, aquacultureVillages: 231, aquacultureFarmers: 16996, marineTourismVillages: 99, unitAquaculture: 3861, unitProcessing: 772, unitCapture: 33726 },
  west_papua: { totalCoastalVillages: 353, totalVillages: 970, fisheryVillages: 321, marineFishermen: 11827, aquacultureVillages: 32, aquacultureFarmers: 2382, marineTourismVillages: 34, unitAquaculture: 163, unitProcessing: 102, unitCapture: 4460 },
  papua: { totalCoastalVillages: 536, totalVillages: 1004, fisheryVillages: 513, marineFishermen: 7681, aquacultureVillages: 62, aquacultureFarmers: 10369, marineTourismVillages: 69, unitAquaculture: 794, unitProcessing: 1074, unitCapture: 7357 },
  central_papua: { totalCoastalVillages: 63, totalVillages: 1170, fisheryVillages: 61, marineFishermen: 1525, aquacultureVillages: 3, aquacultureFarmers: 4883, marineTourismVillages: 13, unitAquaculture: 13, unitProcessing: 0, unitCapture: 553 },
  south_papua: { totalCoastalVillages: 89, totalVillages: 690, fisheryVillages: 88, marineFishermen: 10627, aquacultureVillages: 6, aquacultureFarmers: 3354, marineTourismVillages: 4, unitAquaculture: 165, unitProcessing: 199, unitCapture: 648 },
  southwest_papua: { totalCoastalVillages: 268, totalVillages: 1056, fisheryVillages: 250, marineFishermen: 12075, aquacultureVillages: 40, aquacultureFarmers: 3559, marineTourismVillages: 42, unitAquaculture: 57, unitProcessing: 6, unitCapture: 1239 }
};

export interface LpmukpStats {
  totalDisbursement: number;
  change2024: 'increase' | 'decrease' | 'no change';
}

export const lpmukpProvinceStats: Record<string, LpmukpStats> = {
  aceh: { totalDisbursement: 6024000000, change2024: 'decrease' },
  north_sumatera: { totalDisbursement: 5228500000, change2024: 'decrease' },
  south_sumatera: { totalDisbursement: 40502560000, change2024: 'increase' },
  west_sumatera: { totalDisbursement: 13105000000, change2024: 'decrease' },
  bengkulu: { totalDisbursement: 2289000000, change2024: 'decrease' },
  riau: { totalDisbursement: 15246591200, change2024: 'increase' },
  riau_islands: { totalDisbursement: 1670000000, change2024: 'no change' },
  jambi: { totalDisbursement: 691000000, change2024: 'decrease' },
  lampung: { totalDisbursement: 1159000000, change2024: 'no change' },
  bangka_belitung: { totalDisbursement: 1535000000, change2024: 'increase' },
  west_kalimantan: { totalDisbursement: 3683000000, change2024: 'increase' },
  east_kalimantan: { totalDisbursement: 10555000000, change2024: 'increase' },
  south_kalimantan: { totalDisbursement: 4690000000, change2024: 'increase' },
  central_kalimantan: { totalDisbursement: 970000000, change2024: 'decrease' },
  north_kalimantan: { totalDisbursement: 81256500000, change2024: 'increase' },
  banten: { totalDisbursement: 37295400000, change2024: 'increase' },
  jakarta: { totalDisbursement: 10500000000, change2024: 'decrease' },
  west_java: { totalDisbursement: 146988917250, change2024: 'increase' },
  central_java: { totalDisbursement: 316714085000, change2024: 'increase' },
  yogyakarta: { totalDisbursement: 22290018500, change2024: 'increase' },
  east_java: { totalDisbursement: 46226700000, change2024: 'decrease' },
  bali: { totalDisbursement: 22266500000, change2024: 'increase' },
  east_nusa_tenggara: { totalDisbursement: 5367450000, change2024: 'decrease' },
  west_nusa_tenggara: { totalDisbursement: 27118750000, change2024: 'decrease' },
  gorontalo: { totalDisbursement: 2795000000, change2024: 'no change' },
  west_sulawesi: { totalDisbursement: 665000000, change2024: 'increase' },
  central_sulawesi: { totalDisbursement: 3658132000, change2024: 'increase' },
  north_sulawesi: { totalDisbursement: 10710000000, change2024: 'decrease' },
  southeast_sulawesi: { totalDisbursement: 23888513700, change2024: 'decrease' },
  south_sulawesi: { totalDisbursement: 71412826375, change2024: 'increase' },
  north_maluku: { totalDisbursement: 16575000000, change2024: 'decrease' },
  maluku: { totalDisbursement: 5425000000, change2024: 'decrease' },
  west_papua: { totalDisbursement: 50000000, change2024: 'no change' },
  papua: { totalDisbursement: 13020000000, change2024: 'decrease' },
  central_papua: { totalDisbursement: 0, change2024: 'no change' },
  south_papua: { totalDisbursement: 0, change2024: 'no change' },
  southwest_papua: { totalDisbursement: 0, change2024: 'no change' }
};

export interface InvestmentFlag {
  type: 'green' | 'yellow' | 'red';
  label: string; // e.g., "ITMP", "DPP", "DPR", "KSPN"
  location: string;
  policy: string;
  status: string;
  description: string;
}


export function getTourismFlagRule(frameworkLabels: string[]): "green" | "yellow" | "red" {
  const upper = frameworkLabels.map(l => l.toUpperCase());
  const hasGreen = upper.some(label => ["ITMP", "DPP", "DPR"].includes(label));
  if (hasGreen) return "green";
  const hasYellow = upper.some(label => label === "KSPN");
  if (hasYellow) return "yellow";
  return "red";
}

export function getProvinceTourismFlag(provinceId: string): "green" | "yellow" | "red" {
  const flags = investmentFlagsStats[provinceId] || [];
  return getTourismFlagRule(flags.map(f => f.label));
}

export const investmentFlagsStats: Record<string, InvestmentFlag[]> = {
  north_sumatera: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Lake Toba',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed (by 2022)',
      description: 'Lake Toba is covered by an Integrated Tourism Master Plan (ITMP) completed in 2022 to guide sustainable tourism development.'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Lake Toba',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Active management and development under the Priority Tourism Destination (DPP) framework are currently ongoing.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide areas are designated as a National Strategic Tourism Area (KSPN) with a potential project pipeline scheduled for 2027-2029.'
    }
  ],
  central_java: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Borobudur–Yogyakarta–Prambanan (BYP)',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed (by 2022)',
      description: 'The Borobudur-Yogyakarta-Prambanan (BYP) region is supported by an Integrated Tourism Master Plan (ITMP) completed in 2022.'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Borobudur–Yogyakarta–Prambanan',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'The BYP region is active as a Priority Tourism Destination (DPP) with ongoing development.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Central Java province-wide areas are designated as a National Strategic Tourism Area (KSPN) with a potential project pipeline for 2027-2029.'
    }
  ],
  yogyakarta: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Borobudur–Yogyakarta–Prambanan (BYP)',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed (by 2022)',
      description: 'The Borobudur-Yogyakarta-Prambanan (BYP) region has a completed Integrated Tourism Master Plan (ITMP) since 2022.'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Borobudur–Yogyakarta–Prambanan',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'The BYP region is designated as an active Priority Tourism Destination (DPP) with ongoing execution.'
    }
  ],
  west_nusa_tenggara: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Lombok',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed (by 2022)',
      description: 'Lombok island is supported by an Integrated Tourism Master Plan (ITMP) completed in 2022.'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Lombok–Gili Tramena',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Lombok–Gili Tramena is actively managed under the Priority Tourism Destination (DPP) framework.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide areas are designated as a National Strategic Tourism Area (KSPN) with potential pipeline projects for 2027-2029.'
    }
  ],
  east_java: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Bromo–Tengger–Semeru',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed',
      description: 'Bromo-Tengger-Semeru has a completed Integrated Tourism Master Plan (ITMP) guiding regional growth.'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Bromo–Tengger–Semeru',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Bromo-Tengger-Semeru is active as a Priority Tourism Destination (DPP) with ongoing projects.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide regions are designated as a National Strategic Tourism Area (KSPN) with potential pipeline projects planned for 2027-2029.'
    }
  ],
  east_nusa_tenggara: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Komodo National Park & Labuan Bajo',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed',
      description: 'Komodo National Park & Labuan Bajo are protected and guided by a completed Integrated Tourism Master Plan (ITMP).'
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Labuan Bajo',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Labuan Bajo is actively managed as a Priority Tourism Destination (DPP).'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide regions are recognized as a National Strategic Tourism Area (KSPN) with prospective projects in 2027-2029.'
    }
  ],
  southeast_sulawesi: [
    {
      type: 'green',
      label: 'ITMP',
      location: 'Wakatobi',
      policy: 'Integrated Tourism Master Plan (ITMP)',
      status: 'Completed',
      description: "Wakatobi's marine territory has a completed Integrated Tourism Master Plan (ITMP) for sustainable growth."
    },
    {
      type: 'green',
      label: 'DPP',
      location: 'Wakatobi',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Wakatobi actively receives priority development under the Priority Tourism Destination (DPP) scheme.'
    }
  ],
  north_sulawesi: [
    {
      type: 'green',
      label: 'DPP',
      location: 'Manado–Likupang',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Manado-Likupang is actively developed as a Priority Tourism Destination (DPP).'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide zones are designated as a National Strategic Tourism Area (KSPN) with a potential pipeline for 2027-2029.'
    }
  ],
  southwest_papua: [
    {
      type: 'green',
      label: 'DPP',
      location: 'Raja Ampat',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Raja Ampat is an active Priority Tourism Destination (DPP) with ongoing conservation-first development.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide marine zones are designated as a National Strategic Tourism Area (KSPN) with potential pipeline projects for 2027-2029.'
    }
  ],
  bangka_belitung: [
    {
      type: 'green',
      label: 'DPP',
      location: 'Bangka Belitung',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Bangka Belitung is actively managed as a Priority Tourism Destination (DPP) to bolster sustainable coastal tourism.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide areas are designated as a National Strategic Tourism Area (KSPN) with prospective pipelines from 2027 to 2029.'
    }
  ],
  north_maluku: [
    {
      type: 'green',
      label: 'DPP',
      location: 'Morotai',
      policy: 'Priority Tourism Destinations (DPP)',
      status: 'Active / Ongoing',
      description: 'Morotai is actively funded as a Priority Tourism Destination (DPP) for coastal economic growth.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide regions are designated as a National Strategic Tourism Area (KSPN) with prospective pipelines slated for 2027-2029.'
    }
  ],
  bali: [
    {
      type: 'green',
      label: 'DPR',
      location: 'Province-wide',
      policy: 'Regenerative Tourism Destinations (DPR)',
      status: 'Active / Ongoing',
      description: 'Bali has active provincial support under the Regenerative Tourism Destinations (DPR) initiative to preserve cultural and ecological integrity.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide zones are designated as a National Strategic Tourism Area (KSPN) with potential pipelines for 2027-2029.'
    }
  ],
  jakarta: [
    {
      type: 'green',
      label: 'DPR',
      location: 'DKI Jakarta',
      policy: 'Regenerative Tourism Destinations (DPR)',
      status: 'Active / Ongoing',
      description: 'DKI Jakarta actively operates under the Regenerative Tourism Destinations (DPR) framework to promote eco-tourism.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Special Capital Region',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Special Capital Region is a National Strategic Tourism Area (KSPN) with prospective projects in 2027-2029.'
    }
  ],
  riau_islands: [
    {
      type: 'green',
      label: 'DPR',
      location: 'Province-wide',
      policy: 'Regenerative Tourism Destinations (DPR)',
      status: 'Active / Ongoing',
      description: 'Province-wide regions are actively supported under the Regenerative Tourism Destinations (DPR) program.'
    },
    {
      type: 'yellow',
      label: 'KSPN',
      location: 'Province-wide',
      policy: 'National Strategic Tourism Area (KSPN)',
      status: 'Potential Pipeline (2027–2029)',
      description: 'Province-wide zones are designated as a National Strategic Tourism Area (KSPN) with a potential pipeline for 2027-2029.'
    }
  ]
};

export function getCombinedFlags(flags: InvestmentFlag[] | undefined, provinceId?: string): InvestmentFlag[] {
  if (!flags) return [];
  
  const groups: Record<string, InvestmentFlag[]> = {};
  flags.forEach(flag => {
    let loc = flag.location.trim();
    if (loc === "Borobudur–Yogyakarta–Prambanan") {
      loc = "Borobudur–Yogyakarta–Prambanan (BYP)";
    }
    if (loc === "Lombok–Gili Tramena") {
      loc = "Lombok";
    }
    if (loc === "Labuan Bajo") {
      loc = "Komodo National Park & Labuan Bajo";
    }
    if (loc === "Special Capital Region") {
      loc = "DKI Jakarta";
    }

    // Map "Province-wide" or "Special Capital Region" or "DKI Jakarta" to the main tourism location of the province
    if (provinceId && (loc === "Province-wide" || loc === "Special Capital Region" || loc === "DKI Jakarta")) {
      if (provinceId === "north_sumatera") {
        loc = "Lake Toba";
      } else if (provinceId === "central_java" || provinceId === "yogyakarta") {
        loc = "Borobudur–Yogyakarta–Prambanan (BYP)";
      } else if (provinceId === "west_nusa_tenggara") {
        loc = "Lombok";
      } else if (provinceId === "east_java") {
        loc = "Bromo–Tengger–Semeru";
      } else if (provinceId === "east_nusa_tenggara") {
        loc = "Komodo National Park & Labuan Bajo";
      } else if (provinceId === "north_sulawesi") {
        loc = "Manado–Likupang";
      } else if (provinceId === "southwest_papua") {
        loc = "Raja Ampat";
      } else if (provinceId === "bangka_belitung") {
        loc = "Bangka Belitung";
      } else if (provinceId === "north_maluku") {
        loc = "Morotai";
      } else if (provinceId === "jakarta") {
        loc = "DKI Jakarta";
      }
    }

    if (!groups[loc]) {
      groups[loc] = [];
    }
    groups[loc].push({ ...flag, location: loc });
  });

  const combinedList: InvestmentFlag[] = [];

  Object.entries(groups).forEach(([location, locFlags]) => {
    if (locFlags.length === 1) {
      combinedList.push(locFlags[0]);
    } else {
      let finalType: 'green' | 'yellow' | 'red' = 'yellow';
      if (locFlags.some(f => f.type === 'green')) {
        finalType = 'green';
      } else if (locFlags.some(f => f.type === 'yellow')) {
        finalType = 'yellow';
      } else if (locFlags.some(f => f.type === 'red')) {
        finalType = 'red';
      }

      // Sort green flags first so ITMP, DPP, DPR are featured prominently
      locFlags.sort((a, b) => {
        if (a.type === 'green' && b.type !== 'green') return -1;
        if (a.type !== 'green' && b.type === 'green') return 1;
        return 0;
      });

      const policies = locFlags.map(f => f.policy).join(' & ');
      const statusList = locFlags.map(f => `${f.label}: ${f.status}`).join(' | ');
      const description = `This location (${location}) is integrated under multiple tourism planning frameworks: ${locFlags.map(f => `${f.policy} (${f.status})`).join(', ')}.`;

      combinedList.push({
        type: finalType,
        label: 'Tourism Planning',
        location,
        policy: policies,
        status: statusList,
        description
      });
    }
  });

  return combinedList;
}

interface ParameterInfo {
  name: string;
  source: string;
  sourceUrl?: string;
}

interface SubdimensionInfo {
  id: string;
  name: string;
  info: string;
  parameters: ParameterInfo[];
}

const subdimensionsData: Record<'policy' | 'ecology' | 'economy' | 'social', SubdimensionInfo[]> = {
  policy: [
    {
      id: 'marine_policy',
      name: 'Marine Policy',
      info: 'The policy dimension is essential in assessing the sustainable blue economy as it serves as the foundation for governance, regulation, and strategic implementation. Policy interventions address governance structures that regulate resource use, mitigate environmental risks, and support inclusive economic growth. Without a strong policy dimension, sustainability efforts may lack coherence, enforcement, and stakeholder engagement, ultimately limiting their effectiveness. The indicator scores for marine policy documents are derived from the average of two related parameters: the number of blue economy regulations and the number of blue economy implementation strategies.',
      parameters: [
        { name: 'Blue economy policy in specific region (count)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'The number of implementation strategies (count)', source: 'MMAF Regulatory Portal', sourceUrl: 'https://peraturan.bpk.go.id/' }
      ]
    }
  ],
  ecology: [
    {
      id: 'blue_carbon',
      name: 'Blue Carbon',
      info: "The Blue Carbon indicator is defined solely by the existing carbon stock in each location's coastal ecosystems, without incorporating aspects such as carbon trading, sequestration potential, or reserve valuation. The blue carbon indicator is then calculated by dividing each province's blue carbon value by the maximum blue carbon value across the other 37 provinces.",
      parameters: [
        { name: 'Mangrove carbon sink (t CO2/year/ha)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'Seagrass carbon sink (t CO2/year/ha)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' }
      ]
    },
    {
      id: 'habitat_quality',
      name: 'Habitat Quality',
      info: 'The habitat quality indicator is determined by three essential marine habitats: mangroves, seagrass beds, and coral reefs. The quality of these habitats is quantified based on their coverage area. The average coverage of these three key habitats is then compared to a reference point. This reference point represents the largest recorded coverage of essential habitats among all provinces in Indonesia.',
      parameters: [
        { name: 'Mangrove area (ha)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'Coral area (ha)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' }
      ]
    },
    {
      id: 'biodiversity',
      name: 'Biodiversity',
      info: 'The biodiversity indicator is influenced by two parameters: threatened species and the number of key habitats in each province. This parameter is measured by the number of species. The number of key habitats follows the reason for the creation of conservation areas, where each area must protect at least 20 % - 30 % of critical habitats within the total critical habitat area of the conservation zone.',
      parameters: [
        { name: 'Threatened species (count)', source: 'Monitoring & Evaluation Report of the Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'The number of key habitats (count)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' }
      ]
    },
    {
      id: 'captured_fisheries',
      name: 'Captured Fisheries',
      info: 'The captured fisheries indicator is influenced by two parameters: fish stock and catch fisheries production. Fish stock represents the potential fish catch in each region and is measured in tons. Catch production refers to the total quantity of fish or other aquatic organisms that are harvested from the wild through capture fisheries over a given period. The capture fisheries indicator is then calculated by dividing each of these parameters by their reference points.',
      parameters: [
        { name: 'Fish stocks (metric tonnes)', source: 'MMAF Decree 19 of 2022' },
        { name: 'Catch production (t/year)', source: 'KKP Data Portal (2023)', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-statistik/prod-ikan/summary' }
      ]
    },
    {
      id: 'marine_culture',
      name: 'Marine Culture',
      info: 'The mariculture indicator is derived from an equation using three parameters: mariculture production, mariculture area, and the number of cultivated species. Mariculture production represents the capacity and yield of marine aquaculture production in a given region over one year. Mariculture area in each province also reflects how provincial policies support the development of marine aquaculture potential in square meters (m²). The number of cultivated species serves as an indicator of diversification and the adaptability of the aquaculture sector to various economically and ecologically valuable species.',
      parameters: [
        { name: 'Mariculture production (t/year)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-statistik/prod-ikan/tbl-dinamis' },
        { name: 'The number of cultivated species (count)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-statistik/prod-ikan/tbl-dinamis' },
        { name: 'Mariculture area (m²)', source: 'KKP Land Portal (2023)', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-land/lahan_budidaya/tbl-statis' }
      ]
    },
    {
      id: 'coastal_surveillance',
      name: 'Coastal Surveillance',
      info: 'The coastal surveillance indicator is determined using two parameters: the number of coastal villages with risk management systems and the number of resolved fisheries conflicts. The number of coastal villages with risk management systems is indicated by the presence of facilities such as disaster early warning systems, dedicated tsunami early warning systems, safety equipment, as well as signs and evacuation routes. Regarding fisheries conflicts, the Directorate of Coastal and Marine Resource Surveillance actively addresses issues such as fishing violations, expired permits, and vessels without operating eligibility.',
      parameters: [
        { name: 'The number of coastal villages with risk management systems (count)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'Resolved fisheries conflict (case/year)', source: 'Monitoring & Evaluation Report of MMAF, 2023', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'marine_plastic',
      name: 'Marine Plastic Waste Management',
      info: 'The marine plastic waste indicator is calculated using two parameters: annual plastic waste management and the seawater quality index. Annual plastic waste management refers to the total amount of plastic waste that is collected, processed, treated, or otherwise managed within a given year. Seawater quality index is a composite indicator used to assess the overall condition of seawater by combining multiple physical, chemical, and sometimes biological parameters into a single score.',
      parameters: [
        { name: 'Annual plastic waste management (t/year)', source: 'SIPSN KLHK (2023) [23]', sourceUrl: 'https://sipsn.menlhk.go.id/sipsn/public/home/fasilitas/bsi' },
        { name: 'Seawater quality index (dimensionless)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' }
      ]
    }
  ],
  economy: [
    {
      id: 'fisheries_economy_status',
      name: 'Fisheries Economy Status',
      info: 'The economic status parameters directly reflect key aspects of blue economy performance. Higher Fisherman Exchange Rate/Nilai Tukar Nelayan (NTN) values indicate improved fisher welfare and are positively linked to human development. Gross Regional Domestic Product (GRDP) from marine sectors contributes significantly to regional economic growth, while Special Allocation Fund/Dana Alokasi Khusus (DAK) supports infrastructure that boosts productivity and competitiveness. Export value signals market integration and value addition, which are critical for sustainable economic outcomes.',
      parameters: [
        { name: 'Fisherman Exchange Rate (NTN) (ratio between catch price index and expense index)', source: 'KKP NTN Summary (2023)', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-statistik/ntn/summary' },
        { name: 'Gross Regional Domestic Product (GRDP) (thousand IDR)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'Special Allocation Fund (DAK) per province (year)', source: 'Kemenkeu Portal (2023)', sourceUrl: 'https://djpk.kemenkeu.go.id/portal/data/tkdd' },
        { name: 'Export value of fisheries product (thousand US$/year)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'tourism',
      name: 'Tourism',
      info: 'The tourism indicator assesses the role of marine tourism in economic growth by analyzing the number of ocean parks as well as the total number of tourism visitors per year. More ocean parks indicate better infrastructure and conservation-linked tourism opportunities, while greater visitor numbers drive local employment across lodging, transport, and recreation.',
      parameters: [
        { name: 'The number of marine tourism visits (persons/year)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' },
        { name: 'The number of coastal villages utilized for marine tourism (count)', source: 'Central Bureau of Statistics (BPS) 2023', sourceUrl: 'https://www.bps.go.id/id/publication/2023/11/30/45b0e0c30911979641959fe5/statistik-sumber-daya-laut-dan-pesisir-2023.html' }
      ]
    },
    {
      id: 'fisheries_infrastructure',
      name: 'Fisheries Infrastructure',
      info: 'The facility and infrastructure indicator evaluates the availability of infrastructure supporting fisheries and aquaculture. This indicator includes the number of fishing vessels and the number of fishing ports. Maritime infrastructure boosts economic growth and promotes equitable development, generating employment opportunities and expanding market access.',
      parameters: [
        { name: 'The number of fishing vessel (count)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'The number of fishing port (count)', source: 'PIPP KKP (2023)', sourceUrl: 'https://pipp.kkp.go.id/' }
      ]
    },
    {
      id: 'fisheries_aquaculture_revenue',
      name: 'Fisheries & Aquaculture Revenue',
      info: 'The fisheries revenue indicator is determined by income indicators in the marine sector, including fisheries income and aquaculture income. These parameters provide a direct measure of regional economic vitality in the blue economy. Higher income from capture fisheries reflects thriving fishing activities, while aquaculture income is a major engine of the blue economy.',
      parameters: [
        { name: 'Fisheries income (IDR/year)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Aquaculture income (IDR/year)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    }
  ],
  social: [
    {
      id: 'socio_governance',
      name: 'Socio-Governance Index',
      info: 'The socio-governance index indicator measures social stability by incorporating both the Gender Empowerment Index and the Human Development Index (HDI). The Gender Empowerment Index highlights the importance of gender equality, which helps communities strengthen livelihoods and improve social equity. The Human Development Index reflects key aspects of well-being such as health, education, and living standards.',
      parameters: [
        { name: 'Gender Empowerment Index (dimensionless)', source: 'BPS Gender Empowerment Index (2023)', sourceUrl: 'https://www.bps.go.id/en/statistics-table/2/NDY4IzI=/gender-empowerment-index.html' },
        { name: 'Human Development Index (dimensionless)', source: 'BPS HDI Portal (2023)', sourceUrl: 'https://www.bps.go.id/en/statistics-table/2/NDk0IzI=/metode-baru-indeks-pembangunan-manusia-menurut-provinsi.html' }
      ]
    },
    {
      id: 'marine_education',
      name: 'Marine Education',
      info: 'The marine education indicator invests in human capital from the education sector. This indicator includes evaluating the number of universities offering marine-related programs and specialized vocational schools with focus on marine and fisheries, ensuring specialized training for future blue economy leaders.',
      parameters: [
        { name: 'University (count)', source: 'PDDIKTI Kemdikbud (2023)', sourceUrl: 'https://pddikti.kemdikbud.go.id/' },
        { name: 'Specialized school (count)', source: 'Ministry of Marine Affairs and Fisheries (MMAF), 2023', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'social_capital',
      name: 'Social Capital',
      info: 'The social capital indicator assesses workforce participation in marine industries by analyzing the number of supervisory groups (POKMASWAS) and the conservation community groups. These groups reflect active citizen participation and collective action in managing marine resources sustainably.',
      parameters: [
        { name: 'The number of supervisory groups (POKMASWAS) (count)', source: 'KKP Pokmaswas Portal (2023)', sourceUrl: 'https://portaldata.kkp.go.id/portals/data-statistik/pokmaswas/tbl-dinamis' },
        { name: 'The number of Conservation Community Groups (count)', source: 'KLHK SiskihK Data Set (2023)', sourceUrl: 'https://statistik.menlhk.go.id/siskihK/data_set' }
      ]
    }
  ]
};

export const ibeiDimensions = {
  composite: {
    title: 'Blue Economy Index (IBEI)',
    desc: 'The integrated performance across the economic, environmental, and social pillars of the Indonesia Blue Economy Index (Bappenas).',
    color: 'text-sky-700',
    bgColor: 'bg-sky-50 border-sky-200'
  },
  economic: {
    title: 'Economic Pillar',
    desc: 'Tracks development in Capture Fisheries & Aquaculture, Marine-based Industry, Trade & Transport, Marine-based Tourism, and Technology.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50 border-amber-200'
  },
  environmental: {
    title: 'Environmental Pillar',
    desc: 'Strength of coastal governance, marine resource quality, conservation areas, and renewable energy deployment.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50 border-emerald-200'
  },
  social: {
    title: 'Social Pillar',
    desc: 'Evaluates coastal community welfare, marine education availability, and human health metrics.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50 border-indigo-200'
  }
};


export const policySubdimensionsData = {
  coastal_village: [
    {
      id: "coastal_village_fisheries",
      sectorKey: "fisheries",
      name: "Fisheries Coastal Village Metrics & Quadrants",
      question: "How are coastal fishery villages distributed, scaled, and oriented across Indonesian provinces?",
      info: "Village data is drawn from the Territory dataset of the Indonesia Blue Economy Index (reference year 2025) and joined to provinces by identifier. Three derived measures are computed: Fishery Village Share (coastal fishery villages ÷ total coastal villages × 100), Scale Tier (tertiles of absolute fishery village count), and Quadrant classification crossing share and scale split at the national median.",
      parameters: [
        { name: "Total Coastal Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" },
        { name: "Coastal Fishery Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" }
      ]
    },
    {
      id: "coastal_village_aquaculture",
      sectorKey: "aquaculture",
      name: "Aquaculture Coastal Village Metrics & Quadrants",
      question: "How are coastal aquaculture villages distributed, scaled, and oriented across Indonesian provinces?",
      info: "Village data is drawn from the Territory dataset of the Indonesia Blue Economy Index (reference year 2025) and joined to provinces by identifier. Three derived measures are computed: Aquaculture Village Share (coastal aquaculture villages ÷ total coastal villages × 100), Scale Tier (tertiles of absolute aquaculture village count), and Quadrant classification crossing share and scale split at the national median.",
      parameters: [
        { name: "Total Coastal Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" },
        { name: "Coastal Aquaculture Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" }
      ]
    },
    {
      id: "coastal_village_tourism",
      sectorKey: "tourism",
      name: "Marine Tourism Coastal Village Metrics & Quadrants",
      question: "How are coastal marine tourism villages distributed, scaled, and oriented across Indonesian provinces?",
      info: "Village data is drawn from the Territory dataset of the Indonesia Blue Economy Index (reference year 2025) and joined to provinces by identifier. Three derived measures are computed: Marine Tourism Village Share (coastal marine tourism villages ÷ total coastal villages × 100), Scale Tier (tertiles of absolute marine tourism village count), and Quadrant classification crossing share and scale split at the national median.",
      parameters: [
        { name: "Total Coastal Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" },
        { name: "Coastal Marine Tourism Villages Count", source: "Custodian: BPS / KKP Territory Data 2025" }
      ]
    }
  ],
  tourism: [
    {
      id: "tourism_planning",
      name: "Tourism Planning & Master Plans",
      question: "Has the government established formal tourism destination master plans or strategic area designations in this province?",
      info: "Assesses the presence of active integrated tourism master planning frameworks (ITMP, DPP, DPR) or pipeline designations (KSPN) as catalogued by Ministry of Tourism & Creative Economy (Kemenparekraf) and local government decrees.",
      flagRule: {
        title: "Tourism Planning Flag Criteria",
        rules: [
          { tier: "green", name: "Green flag — planning active", desc: "The region holds an active Integrated Tourism Master Plan (ITMP), Priority Tourism Destination (DPP), or Regenerative Tourism Destination (DPR). The government has already invested in destination planning." },
          { tier: "yellow", name: "Yellow flag — planning potential", desc: "The region is designated a National Strategic Tourism Area (KSPN) with pipeline potential but no active master plan." },
          { tier: "red", name: "Red flag — no plan on record", desc: "None of ITMP, DPP, DPR, or KSPN on record." }
        ],
        note: "Green outweighs yellow: if any green-tier framework is present, the region flags green regardless of KSPN status."
      },
      parameters: [
        { name: "Integrated Tourism Master Plan (ITMP)", source: "Ministry of Tourism & Creative Economy (Kemenparekraf) / Bappenas" },
        { name: "Priority Tourism Destination (DPP)", source: "Ministry of Tourism & Creative Economy (Kemenparekraf)" },
        { name: "Regenerative Tourism Destination (DPR)", source: "Ministry of Tourism & Creative Economy (Kemenparekraf)" },
        { name: "National Strategic Tourism Area (KSPN)", source: "Ministry of ATR/BPN & Kemenparekraf" }
      ]
    }
  ],
  fisheries: [
    {
      id: "fisheries_management",
      name: "Fisheries Management & Smallholders",
      question: "How effectively are marine capture fisheries managed and integrated with smallholder fisherfolk communities?",
      info: "Measures capture fisheries stock health, small-scale fisher registration, vessel management, and smallholder cooperative engagement.",
      status: "under_development",
      parameters: [
        { name: "Fish Stock & Capture Volume", source: "Custodian: KKP Data Portal", sourceUrl: "https://portaldata.kkp.go.id/" },
        { name: "Fisherman Exchange Rate (NTN)", source: "Custodian: Statistics Indonesia (BPS)", sourceUrl: "https://www.bps.go.id/" }
      ]
    }
  ],
  aquaculture: [
    {
      id: "aquaculture_livelihoods",
      name: "Aquaculture & Coastal Livelihoods",
      question: "What is the sustainable carrying capacity and smallholder engagement in coastal mariculture and aquaculture?",
      info: "Assesses aquaculture zoning, seaweed and brackish-water farm productivity, and environmental carrying capacity.",
      status: "under_development",
      parameters: [
        { name: "Mariculture & Brackish-Water Yields", source: "Custodian: KKP Data Portal", sourceUrl: "https://portaldata.kkp.go.id/" },
        { name: "Cultivated Species Diversification", source: "Custodian: KKP Data Portal", sourceUrl: "https://portaldata.kkp.go.id/" }
      ]
    }
  ],
  conservation: [
    {
      id: "evika_effectiveness",
      name: "Conservation Effectiveness (EVIKA)",
      question: "How effectively managed are the designated Marine Protected Areas (MPAs) in this province according to national evaluation standards?",
      info: "About EVIKA Framework\nEVIKA (Evaluasi Efektivitas Pengelolaan Kawasan Konservasi) is the standardized evaluation tool of Indonesia's Ministry of Marine Affairs and Fisheries (KKP). Established under Decree of the Director General of Marine Spatial Management No. 28/KEP-DJPRL/2020, it assesses designated marine and aquatic protected areas (kawasan konservasi) to measure management effectiveness across governance, resources, targets, and socio-economic dimensions.\n\nEvaluation is carried out by an appointed Assessment Team (Tim Penilai) drawn from Bappenas, Ministry of Finance, Ministry of Home Affairs, KKP, universities, and conservation experts. It evaluates performance against input, process, output, and outcome stages.",
      tiers: [
        { name: "Gold / Sustainable Management", criteria: "Score > 0.85 (> 85%)", color: "bg-amber-100 text-amber-900 border-amber-300" },
        { name: "Silver / Optimum Management", criteria: "Score 0.50 – 0.85 (50% – 85%)", color: "bg-slate-200 text-slate-800 border-slate-300" },
        { name: "Bronze / Minimum Management", criteria: "Score < 0.50 (< 50%)", color: "bg-amber-900/10 text-amber-900 border-amber-800/30" }
      ],
      parameters: [
        { name: "EVIKA Evaluation Index", source: "KKP Directorate General of Marine Spatial Management (DJPRL)", sourceUrl: "https://kkp.go.id/djprl" },
        { name: "Designated Marine Protected Area Coverage & Zoning", source: "KKP Conservation Portal", sourceUrl: "https://kkp.go.id/" }
      ]
    }
  ]
};

export const ibeiSubdimensionsData = {
  economic: [
    {
      id: 'capture_fisheries',
      name: 'Capture Fisheries & Aquaculture',
      info: 'Tracks wild-caught landing volumes, aquaculture farming output, brackish-water pond (tambak) productivity, and seaweed aquaculture as key drivers of the coastal economic pillar.',
      parameters: [
        { name: 'Role/contribution of the fisheries sector to GDP (%)', source: 'Custodian: Statistics Indonesia (BPS)', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Fisheries production volume (ton)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Brackish-water pond (tambak) aquaculture production volume (ton)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Aquaculture production volume (ton)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Seaweed aquaculture production volume (ton)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'trade_transport',
      name: 'Trade, Transport & Logistics',
      info: 'Reflects marine logistics networks, port efficiency, shipping connectivity, passenger transport, and domestic/export trade volumes.',
      parameters: [
        { name: 'Sea freight volume (ton)', source: 'Custodian: Statistics Indonesia (BPS)', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of sea transport passengers (persons)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of sea transport passengers at 25 strategic ports (persons)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Fisheries export value (1,000 USD)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Contribution of fisheries product exports to total exports (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Volume of live and fresh fisheries exports (ton)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    },
    {
      id: 'marine_industry',
      name: 'Marine-Based Industry',
      info: 'Measures local capacity for processed seafood exports, salt production volume, and basic fleet/vessels infrastructure.',
      parameters: [
        { name: 'Processed fish export volume (ton)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Salt production volume (ton)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Number of fishing boats/vessels (units)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'marine_tourism',
      name: 'Marine-Based Tourism',
      info: 'Assesses the scale of coastal and marine tourism through designated marine tourism villages and registered commercial water tourism (tirta) businesses.',
      parameters: [
        { name: 'Number of marine tourism villages (villages)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of commercial water tourism (tirta) businesses (business units)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    },
    {
      id: 'technology',
      name: 'Industrial Fishing',
      info: 'Measures technology adoption and industrial scale in the fleet, proxied by the count of modern, high-capacity fishing vessels above 30 Gross Tonnage.',
      parameters: [
        { name: 'Number of marine capture fishing vessels > 30 GT (units)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'governance',
      name: 'Fish Auction Places (TPI)',
      info: 'Evaluates the integration of formal marketing institutions and government infrastructure support, proxied by the number of fishing ports equipped with Fish Auction Places (TPI).',
      parameters: [
        { name: 'Number of fishing ports with fish auction places (TPI) (units)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    }
  ],
  environmental: [
    {
      id: 'resource_quality',
      name: 'Marine Resource Quality & Conservation',
      info: 'Measures water quality, health and coverage of coral reefs, seagrass beds, and mangrove forests, along with waste disposal systems, marine debris management, and designated MPA coverage.',
      parameters: [
        { name: 'Good-quality coral reef area (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Good-quality seagrass area (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Good-quality mangrove forest area (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of coastal villages with waste disposal sites (villages)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of coastal villages with toilet/sewerage facilities (villages)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Mangrove/swamp/peatland planting and rehabilitation (hectares)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Volume of marine waste leakage (ton) — REVERSED', source: 'Custodian: TKN PSL', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Volume of waste disposed on land (ton/year) — REVERSED', source: 'Custodian: Ministry of Environment & Forestry (KLHK)', sourceUrl: 'https://sipsn.menlhk.go.id/' },
        { name: 'Marine conservation area (ha)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'renewable_energy',
      name: 'Renewable Energy',
      info: 'Reflects coastal clean energy integration, including solar power (PLTS) and hydropower (PLTA) installed capacities and electricity outputs.',
      parameters: [
        { name: 'Installed solar power (PLTS) capacity (megawatt)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Electricity generated by solar power (PLTS) (GWh)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Installed hydropower (PLTA) capacity (megawatt)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Electricity generated by hydropower (PLTA) (GWh)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    }
  ],
  social: [
    {
      id: 'welfare',
      name: 'Welfare',
      info: 'Tracks social safety nets, poverty relief dependency, and workforce inclusivity—including the scale of fishers/farmers and women workers in the fisheries sector.',
      parameters: [
        { name: 'Percentage of fisheries-sector population receiving the Family Hope Program / PKH (%) — REVERSED', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Number of women workers in the fisheries sector (persons)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Number of fishers and fish farmers (persons)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' }
      ]
    },
    {
      id: 'health',
      name: 'Health',
      info: 'Measures nutritional intake (calorie and protein consumption from fish), health insurance coverage for sector workers, and coastal poverty rates.',
      parameters: [
        { name: 'Average calorie consumption from fish per capita (kcal)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Average protein consumption from fish per capita', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Percentage of fisheries-sector population with health insurance (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Percentage of coastal population below the poverty line (%) — REVERSED', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    },
    {
      id: 'education',
      name: 'Research & Development (R&D) and Education',
      info: 'Tracks formal/vocational education output, skilled workforce training, secondary education completion, and smart student support (PIP) in the sector.',
      parameters: [
        { name: 'Number of maritime vocational high schools / SMK (schools)', source: 'Custodian: Ministry of Primary & Secondary Education', sourceUrl: 'https://www.kemdikbud.go.id/' },
        { name: 'Number of fishery school graduates (persons)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Number of fisheries training participants (persons)', source: 'Custodian: KKP', sourceUrl: 'https://portaldata.kkp.go.id/' },
        { name: 'Percentage of fisheries-sector population with SMA (upper-secondary) education (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Percentage of fisheries-sector population with at least an SMA diploma (%)', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' },
        { name: 'Percentage of fisheries-sector population receiving the Smart Indonesia Program / PIP (%) — REVERSED', source: 'Custodian: BPS', sourceUrl: 'https://www.bps.go.id/' }
      ]
    }
  ]
};

export const ibeiProvincesData: Record<string, { economic: number; environmental: number; social: number; composite: number; subdimensions: Record<string, number> }> = {
  aceh: {
    economic: 0.3746, environmental: 0.1724, social: 0.6483, composite: 0.5037,
    subdimensions: { capture_fisheries: 0.0375, marine_industry: 0.1079, trade_transport: 0.0865, marine_tourism: 0.2889, technology: 1.9037, governance: 0.8459, resource_quality: 0.2227, renewable_energy: 0.0000, welfare: 0.3294, education: 0.6181, health: 0.6924 }
  },
  north_sumatera: {
    economic: 0.2305, environmental: 0.3769, social: 0.5511, composite: 0.5022,
    subdimensions: { capture_fisheries: 0.0520, marine_industry: 0.2434, trade_transport: 0.1225, marine_tourism: 0.2316, technology: 0.8676, governance: 0.1467, resource_quality: 0.1755, renewable_energy: 0.3115, welfare: 0.2974, education: 0.4283, health: 0.6035 }
  },
  south_sumatera: {
    economic: 0.0207, environmental: 0.0622, social: 0.3802, composite: 0.1914,
    subdimensions: { capture_fisheries: 0.0458, marine_industry: 0.0149, trade_transport: 0.0050, marine_tourism: 0.0182, technology: 0.0254, governance: 0.0087, resource_quality: 0.0603, renewable_energy: 0.0200, welfare: 0.1767, education: 0.3050, health: 0.4221 }
  },
  west_sumatera: {
    economic: 0.0797, environmental: 0.1067, social: 0.4232, composite: 0.2554,
    subdimensions: { capture_fisheries: 0.0430, marine_industry: 0.0808, trade_transport: 0.0140, marine_tourism: 0.1067, technology: 0.0438, governance: 0.0949, resource_quality: 0.0497, renewable_energy: 0.0882, welfare: 0.4001, education: 0.3204, health: 0.4192 }
  },
  bengkulu: {
    economic: 0.0820, environmental: 0.1415, social: 0.4341, composite: 0.2777,
    subdimensions: { capture_fisheries: 0.0388, marine_industry: 0.0202, trade_transport: 0.0010, marine_tourism: 0.1145, technology: 0.0115, governance: 0.2158, resource_quality: 0.1111, renewable_energy: 0.0717, welfare: 0.0989, education: 0.3256, health: 0.5139 }
  },
  riau: {
    economic: 0.0909, environmental: 0.0971, social: 0.4448, composite: 0.2643,
    subdimensions: { capture_fisheries: 0.0236, marine_industry: 0.0625, trade_transport: 0.1107, marine_tourism: 0.1562, technology: 0.0346, governance: 0.0173, resource_quality: 0.0831, renewable_energy: 0.0423, welfare: 0.1982, education: 0.3133, health: 0.5049 }
  },
  riau_islands: {
    economic: 0.3800, environmental: 0.1302, social: 0.5497, composite: 0.4460,
    subdimensions: { capture_fisheries: 0.0145, marine_industry: 0.1614, trade_transport: 1.1150, marine_tourism: 0.2004, technology: 0.6415, governance: 0.0087, resource_quality: 0.1469, renewable_energy: 0.0213, welfare: 0.3649, education: 0.3626, health: 0.5967 }
  },
  jambi: {
    economic: 0.0104, environmental: 0.0115, social: 0.3410, composite: 0.1467,
    subdimensions: { capture_fisheries: 0.0128, marine_industry: 0.0150, trade_transport: 0.0003, marine_tourism: 0.0130, technology: 0.0138, governance: 0.0000, resource_quality: 0.0149, renewable_energy: 0.0000, welfare: 0.0846, education: 0.2443, health: 0.4041 }
  },
  lampung: {
    economic: 0.1081, environmental: 0.1148, social: 0.3764, composite: 0.2528,
    subdimensions: { capture_fisheries: 0.0415, marine_industry: 0.0563, trade_transport: 0.0269, marine_tourism: 0.2655, technology: 0.0046, governance: 0.0604, resource_quality: 0.1006, renewable_energy: 0.0476, welfare: 0.1523, education: 0.4668, health: 0.3907 }
  },
  bangka_belitung: {
    economic: 0.0630, environmental: 0.0853, social: 0.5866, composite: 0.3034,
    subdimensions: { capture_fisheries: 0.0287, marine_industry: 0.0000, trade_transport: 0.0471, marine_tourism: 0.1197, technology: 0.0185, governance: 0.0863, resource_quality: 0.1082, renewable_energy: 0.0020, welfare: 0.2535, education: 0.4083, health: 0.6687 }
  },
  west_kalimantan: {
    economic: 0.0947, environmental: 0.1746, social: 0.4445, composite: 0.3034,
    subdimensions: { capture_fisheries: 0.0175, marine_industry: 0.0839, trade_transport: 0.0249, marine_tourism: 0.1145, technology: 0.1777, governance: 0.1381, resource_quality: 0.1569, renewable_energy: 0.0687, welfare: 0.2366, education: 0.3570, health: 0.4854 }
  },
  east_kalimantan: {
    economic: 0.1036, environmental: 0.1148, social: 0.5314, composite: 0.3130,
    subdimensions: { capture_fisheries: 0.0479, marine_industry: 0.1013, trade_transport: 0.1020, marine_tourism: 0.1405, technology: 0.0138, governance: 0.0432, resource_quality: 0.1470, renewable_energy: 0.0012, welfare: 0.3533, education: 0.2982, health: 0.5873 }
  },
  south_kalimantan: {
    economic: 0.0912, environmental: 0.0622, social: 0.4856, composite: 0.2644,
    subdimensions: { capture_fisheries: 0.0318, marine_industry: 0.1215, trade_transport: 0.0385, marine_tourism: 0.0833, technology: 0.3396, governance: 0.0345, resource_quality: 0.0719, renewable_energy: 0.0098, welfare: 0.3372, education: 0.5024, health: 0.4866 }
  },
  central_kalimantan: {
    economic: 0.0456, environmental: 0.0540, social: 0.4918, composite: 0.2428,
    subdimensions: { capture_fisheries: 0.0250, marine_industry: 0.0498, trade_transport: 0.0217, marine_tourism: 0.0443, technology: 0.0736, governance: 0.0432, resource_quality: 0.0698, renewable_energy: 0.0000, welfare: 0.4012, education: 0.3275, health: 0.5133 }
  },
  north_kalimantan: {
    economic: 0.0771, environmental: 0.0278, social: 0.7189, composite: 0.3347,
    subdimensions: { capture_fisheries: 0.1890, marine_industry: 0.0495, trade_transport: 0.0755, marine_tourism: 0.0390, technology: 0.0046, governance: 0.0173, resource_quality: 0.0269, renewable_energy: 0.0089, welfare: 0.4224, education: 0.5669, health: 0.7765 }
  },
  banten: {
    economic: 0.1355, environmental: 0.0425, social: 0.4027, composite: 0.2400,
    subdimensions: { capture_fisheries: 0.0243, marine_industry: 0.0588, trade_transport: 0.0365, marine_tourism: 0.2212, technology: 0.1246, governance: 0.2417, resource_quality: 0.0549, renewable_energy: 0.0000, welfare: 0.1289, education: 0.2996, health: 0.4672 }
  },
  jakarta: {
    economic: 0.3608, environmental: 0.0407, social: 0.3363, composite: 0.3089,
    subdimensions: { capture_fisheries: 0.0042, marine_industry: 0.2103, trade_transport: 0.2342, marine_tourism: 0.0546, technology: 4.8343, governance: 0.0432, resource_quality: 0.0490, renewable_energy: 0.0037, welfare: 0.1301, education: 0.3076, health: 0.3727 }
  },
  west_java: {
    economic: 0.4002, environmental: 0.5077, social: 0.3806, composite: 0.5699,
    subdimensions: { capture_fisheries: 0.1752, marine_industry: 0.2018, trade_transport: 0.0547, marine_tourism: 0.7417, technology: 0.8884, governance: 0.3798, resource_quality: 0.0876, renewable_energy: 0.5683, welfare: 0.4009, education: 0.5456, health: 0.3143 }
  },
  central_java: {
    economic: 0.4676, environmental: 0.3082, social: 0.4939, composite: 0.5475,
    subdimensions: { capture_fisheries: 0.0859, marine_industry: 0.5135, trade_transport: 0.1124, marine_tourism: 0.5413, technology: 0.5182, governance: 0.6732, resource_quality: 0.2757, renewable_energy: 0.1226, welfare: 0.6324, education: 1.2664, health: 0.2652 }
  },
  yogyakarta: {
    economic: 0.0447, environmental: 0.0098, social: 0.2300, composite: 0.1161,
    subdimensions: { capture_fisheries: 0.0110, marine_industry: 0.0045, trade_transport: 0.0000, marine_tourism: 0.0625, technology: 0.0046, governance: 0.1381, resource_quality: 0.0127, renewable_energy: 0.0000, welfare: 0.0787, education: 0.3992, health: 0.2196 }
  },
  east_java: {
    economic: 0.6531, environmental: 0.2771, social: 0.4781, composite: 0.6055,
    subdimensions: { capture_fisheries: 0.2338, marine_industry: 0.8573, trade_transport: 0.3895, marine_tourism: 0.7209, technology: 0.4130, governance: 0.4661, resource_quality: 0.2603, renewable_energy: 0.0977, welfare: 0.5824, education: 0.7336, health: 0.3640 }
  },
  bali: {
    economic: 0.2968, environmental: 0.1257, social: 0.3259, composite: 0.3186,
    subdimensions: { capture_fisheries: 0.0213, marine_industry: 0.1227, trade_transport: 0.3472, marine_tourism: 0.4060, technology: 1.4745, governance: 0.0432, resource_quality: 0.1024, renewable_energy: 0.0599, welfare: 0.1073, education: 0.2706, health: 0.3718 }
  },
  east_nusa_tenggara: {
    economic: 0.2714, environmental: 0.4042, social: 0.4814, composite: 0.5050,
    subdimensions: { capture_fisheries: 0.2989, marine_industry: 0.1270, trade_transport: 0.2183, marine_tourism: 0.4762, technology: 0.0046, governance: 0.0691, resource_quality: 0.3206, renewable_energy: 0.2016, welfare: 0.4388, education: 0.5377, health: 0.4464 }
  },
  west_nusa_tenggara: {
    economic: 0.1691, environmental: 0.4743, social: 0.5114, composite: 0.5073,
    subdimensions: { capture_fisheries: 0.1893, marine_industry: 0.1695, trade_transport: 0.0339, marine_tourism: 0.2811, technology: 0.0046, governance: 0.0518, resource_quality: 0.2108, renewable_energy: 0.4020, welfare: 0.2561, education: 0.4154, health: 0.5617 }
  },
  gorontalo: {
    economic: 0.0741, environmental: 0.2414, social: 0.5596, composite: 0.3730,
    subdimensions: { capture_fisheries: 0.0413, marine_industry: 0.0584, trade_transport: 0.0042, marine_tourism: 0.0989, technology: 0.1177, governance: 0.1036, resource_quality: 0.0917, renewable_energy: 0.2203, welfare: 0.1801, education: 0.4185, health: 0.6486 }
  },
  west_sulawesi: {
    economic: 0.0565, environmental: 0.0854, social: 0.6276, composite: 0.3172,
    subdimensions: { capture_fisheries: 0.0539, marine_industry: 0.0466, trade_transport: 0.0014, marine_tourism: 0.0755, technology: 0.2423, governance: 0.0173, resource_quality: 0.1104, renewable_energy: 0.0000, welfare: 0.2010, education: 0.6688, health: 0.6876 }
  },
  central_sulawesi: {
    economic: 0.2173, environmental: 0.3442, social: 0.5853, composite: 0.4944,
    subdimensions: { capture_fisheries: 0.1594, marine_industry: 0.1899, trade_transport: 0.0353, marine_tourism: 0.4216, technology: 0.0115, governance: 0.1122, resource_quality: 0.3192, renewable_energy: 0.1255, welfare: 0.2698, education: 0.4758, health: 0.6490 }
  },
  north_sulawesi: {
    economic: 0.1942, environmental: 0.4286, social: 0.6213, composite: 0.5399,
    subdimensions: { capture_fisheries: 0.0740, marine_industry: 0.1371, trade_transport: 0.1367, marine_tourism: 0.3357, technology: 0.4361, governance: 0.0345, resource_quality: 0.2509, renewable_energy: 0.3030, welfare: 0.2601, education: 0.4355, health: 0.7099 }
  },
  southeast_sulawesi: {
    economic: 0.2088, environmental: 0.2447, social: 0.7465, composite: 0.5072,
    subdimensions: { capture_fisheries: 0.1142, marine_industry: 0.2158, trade_transport: 0.1152, marine_tourism: 0.3019, technology: 0.2229, governance: 0.0863, resource_quality: 0.3113, renewable_energy: 0.0049, welfare: 0.4725, education: 0.5875, health: 0.7974 }
  },
  south_sulawesi: {
    economic: 0.4428, environmental: 0.3397, social: 0.7759, composite: 0.6651,
    subdimensions: { capture_fisheries: 0.8901, marine_industry: 0.2736, trade_transport: 0.3928, marine_tourism: 0.3253, technology: 0.0023, governance: 0.2158, resource_quality: 0.2986, renewable_energy: 0.1403, welfare: 0.7461, education: 0.8901, health: 0.7043 }
  },
  north_maluku: {
    economic: 0.1425, environmental: 0.3358, social: 0.6158, composite: 0.4706,
    subdimensions: { capture_fisheries: 0.0393, marine_industry: 0.0914, trade_transport: 0.0518, marine_tourism: 0.3002, technology: 0.1292, governance: 0.0863, resource_quality: 0.4284, renewable_energy: 0.0055, welfare: 0.1755, education: 0.3795, health: 0.7363 }
  },
  maluku: {
    economic: 0.2450, environmental: 0.2509, social: 0.6447, composite: 0.4848,
    subdimensions: { capture_fisheries: 0.0762, marine_industry: 0.2684, trade_transport: 0.4061, marine_tourism: 0.2394, technology: 0.0185, governance: 0.0259, resource_quality: 0.3157, renewable_energy: 0.0085, welfare: 0.3413, education: 0.4792, health: 0.7122 }
  },
  west_papua: {
    economic: 0.0428, environmental: 0.2088, social: 0.6182, composite: 0.3673,
    subdimensions: { capture_fisheries: 0.0147, marine_industry: 0.0466, trade_transport: 0.0312, marine_tourism: 0.0599, technology: 0.0415, governance: 0.0173, resource_quality: 0.2581, renewable_energy: 0.0117, welfare: 0.2783, education: 0.3427, health: 0.7195 }
  },
  papua: {
    economic: 0.0803, environmental: 0.1191, social: 0.4957, composite: 0.2908,
    subdimensions: { capture_fisheries: 0.0301, marine_industry: 0.0522, trade_transport: 0.0419, marine_tourism: 0.1692, technology: 0.0669, governance: 0.0259, resource_quality: 0.1469, renewable_energy: 0.0070, welfare: 0.3549, education: 0.4636, health: 0.5036 }
  },
  central_papua: {
    economic: 0.0089, environmental: 0.0151, social: 0.1846, composite: 0.0851,
    subdimensions: { capture_fisheries: 0.0046, marine_industry: 0.0000, trade_transport: 0.0001, marine_tourism: 0.0312, technology: 0.0000, governance: 0.0000, resource_quality: 0.0128, renewable_energy: 0.0067, welfare: 0.5686, education: 0.1457, health: 0.0764 }
  },
  south_papua: {
    economic: 0.0067, environmental: 0.0268, social: 0.2662, composite: 0.1225,
    subdimensions: { capture_fisheries: 0.0302, marine_industry: 0.0000, trade_transport: 0.0000, marine_tourism: 0.0052, technology: 0.0000, governance: 0.0000, resource_quality: 0.0148, renewable_energy: 0.0198, welfare: 0.4688, education: 0.1197, health: 0.2222 }
  },
  southwest_papua: {
    economic: 0.0380, environmental: 0.0599, social: 0.2154, composite: 0.1316,
    subdimensions: { capture_fisheries: 0.0234, marine_industry: 0.0000, trade_transport: 0.0229, marine_tourism: 0.1119, technology: 0.0000, governance: 0.0000, resource_quality: 0.0617, renewable_energy: 0.0157, welfare: 0.2781, education: 0.2481, health: 0.1764 }
  }
};

export default function IndonesiaIndexMap({
  initialFramework,
  initialDimension,
  initialSubdimCategory,
  onFrameworkChange,
  onDimensionChange,
  onSubdimCategoryChange
}: {
  initialFramework?: 'mfbei' | 'ibei' | 'policy';
  initialDimension?: string;
  initialSubdimCategory?: 'policy' | 'ecology' | 'economy' | 'social' | 'economic' | 'environmental' | 'tourism' | 'fisheries' | 'aquaculture' | 'conservation' | 'coastal_village';
  onFrameworkChange?: (framework: 'mfbei' | 'ibei' | 'policy') => void;
  onDimensionChange?: (dim: string) => void;
  onSubdimCategoryChange?: (cat: any) => void;
} = {}) {
  const [activeFramework, setActiveFramework] = useState<'mfbei' | 'ibei' | 'policy'>(initialFramework || 'policy');
  const [selectedDimension, setSelectedDimension] = useState<string>(initialDimension || 'coastal_village');
  const [villageSector, setVillageSector] = useState<'fisheries' | 'aquaculture' | 'tourism'>('fisheries');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string | null>('east_java');
  const [hoveredProvince, setHoveredProvince] = useState<ProvinceData | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedIsland, setSelectedIsland] = useState<string>('all');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const [activeSubdimCategory, setActiveSubdimCategory] = useState<'policy' | 'ecology' | 'economy' | 'social' | 'economic' | 'environmental' | 'tourism' | 'fisheries' | 'aquaculture' | 'conservation' | 'coastal_village'>(initialSubdimCategory || 'coastal_village');

  React.useEffect(() => {
    if (initialFramework) {
      setActiveFramework(initialFramework);
    }
  }, [initialFramework]);

  React.useEffect(() => {
    if (initialDimension) {
      setSelectedDimension(initialDimension);
    }
  }, [initialDimension]);

  React.useEffect(() => {
    if (initialSubdimCategory) {
      setActiveSubdimCategory(initialSubdimCategory);
    }
  }, [initialSubdimCategory]);
  const [selectedSubdimId, setSelectedSubdimId] = useState<string>('coastal_village_fisheries');
  const [selectedSubdimensionId, setSelectedSubdimensionId] = useState<string | null>(null);

  React.useEffect(() => {
    if (selectedSubdimId === 'coastal_village_fisheries') {
      setVillageSector('fisheries');
    } else if (selectedSubdimId === 'coastal_village_aquaculture') {
      setVillageSector('aquaculture');
    } else if (selectedSubdimId === 'coastal_village_tourism') {
      setVillageSector('tourism');
    }
  }, [selectedSubdimId]);

  const activeMapDimension = selectedSubdimensionId || selectedDimension;

  const currentSubdimension = useMemo(() => {
    let data: any;
    if (activeFramework === 'policy') {
      data = policySubdimensionsData;
    } else if (activeFramework === 'mfbei') {
      data = subdimensionsData;
    } else {
      data = ibeiSubdimensionsData;
    }
    const categoryData = data[activeSubdimCategory];
    return categoryData?.find((s: any) => s.id === selectedSubdimId) || categoryData?.[0] || null;
  }, [activeFramework, activeSubdimCategory, selectedSubdimId]);

  // Compute composite scores (average of all dimensions for MFBEI, or load pre-calculated for IBEI)
  const fullyCalculatedProvinces = useMemo(() => {
    if (activeFramework === 'mfbei') {
      return provincesData.map(p => {
        const composite = parseFloat(((p.policy + p.ecology + p.economy + p.social) / 4).toFixed(3));
        return { ...p, composite };
      });
    } else if (activeFramework === 'ibei') {
      return provincesData.map(p => {
        const ibeiData = ibeiProvincesData[p.id] || { economic: 0.15, environmental: 0.15, social: 0.15, composite: 0.15, subdimensions: {} };
        return {
          ...p,
          economic: ibeiData.economic,
          environmental: ibeiData.environmental,
          social: ibeiData.social,
          composite: ibeiData.composite,
          subdimensions: ibeiData.subdimensions
        };
      });
    } else {
      // framework === 'policy'
      const evikaScores: Record<string, number | null> = {
        aceh: 0.51,
        north_sumatera: 0.34,
        south_sumatera: null,
        west_sumatera: 0.59,
        bengkulu: null,
        riau: 0.61,
        riau_islands: 0.58,
        jambi: null,
        lampung: 0.56,
        bangka_belitung: 0.41,
        west_kalimantan: 0.32,
        east_kalimantan: 0.53,
        south_kalimantan: 0.65,
        central_kalimantan: 0.68,
        north_kalimantan: 0.31,
        banten: 0.53,
        jakarta: null,
        west_java: 0.65,
        central_java: 0.49,
        yogyakarta: 0.62,
        east_java: 0.66,
        bali: 0.39,
        east_nusa_tenggara: 0.62,
        west_nusa_tenggara: 0.67,
        gorontalo: 0.44,
        west_sulawesi: 0.21,
        central_sulawesi: 0.59,
        north_sulawesi: 0.44,
        southeast_sulawesi: 0.46,
        south_sulawesi: 0.36,
        north_maluku: 0.57,
        maluku: 0.57,
        west_papua: 0.43,
        papua: 0.52,
        central_papua: null,
        south_papua: 0.13,
        southwest_papua: 0.83
      };
      return provincesData.map(p => {
        const flag = getProvinceTourismFlag(p.id);
        const tourism = flag === 'green' ? 1.0 : flag === 'yellow' ? 0.5 : 0.0;
        const evikaVal = evikaScores[p.id] !== undefined ? evikaScores[p.id] : null;
        const conservation = evikaVal !== null ? evikaVal : 0.0;
        return {
          ...p,
          tourism,
          fisheries: 0.0,
          aquaculture: 0.0,
          conservation,
          subdimensions: {
            tourism,
            fisheries: 0.0,
            aquaculture: 0.0,
            conservation
          }
        };
      });
    }
  }, [activeFramework]);

  const selectedProvince = useMemo(() => {
    return fullyCalculatedProvinces.find(p => p.id === selectedProvinceId) || null;
  }, [selectedProvinceId, fullyCalculatedProvinces]);

  // Dimension details based on framework
  const dimensions = useMemo(() => {
    if (activeFramework === 'mfbei') {
      return {
        composite: {
          title: 'Composite Blue Economy Index',
          desc: 'The integrated performance across all policy, ecological, commercial, and gender-inclusive parameters.',
          color: 'text-sky-750',
          bgColor: 'bg-sky-50 border-sky-200'
        },
        policy: {
          title: 'Policy Dimension',
          desc: 'Strength of coastal zone regulations (RZWP3K), maritime planning cohesion, and formal smallholder protection decrees.',
          color: 'text-purple-700',
          bgColor: 'bg-purple-50 border-purple-200'
        },
        ecology: {
          title: 'Ecology Dimension',
          desc: 'Coral reef protection, mangrove canopy cover, Marine Protected Area (MPA) co-management, and habitat health metrics.',
          color: 'text-emerald-700',
          bgColor: 'bg-emerald-50 border-emerald-200'
        },
        economy: {
          title: 'Economy Dimension',
          desc: 'Small-scale fishery revenues, local supply chain cold chain coverage, solar-ice usage, and cooperative trading power.',
          color: 'text-amber-700',
          bgColor: 'bg-amber-50 border-amber-200'
        },
        social: {
          title: 'Social Dimension',
          desc: 'Gender equality in ocean cooperatives, direct safety nets for fishermen, community zoning rights, and local co-management.',
          color: 'text-indigo-700',
          bgColor: 'bg-indigo-50 border-indigo-200'
        }
      };
    } else if (activeFramework === 'ibei') {
      return {
        composite: {
          title: 'Composite Blue Economy Index (IBEI)',
          desc: 'The integrated performance across economic, environmental, and social pillars according to the Bappenas Indonesia Blue Economy Index.',
          color: 'text-sky-750',
          bgColor: 'bg-sky-50 border-sky-200'
        },
        economic: {
          title: 'Economic Pillar',
          desc: 'Assesses fisheries & aquaculture, marine-based industry, trade & transport, marine-based tourism, and technological adoption.',
          color: 'text-amber-700',
          bgColor: 'bg-amber-50 border-amber-200'
        },
        environmental: {
          title: 'Environmental Pillar',
          desc: 'Assesses governance, marine resource quality & conservation, and renewable energy in coastal regions.',
          color: 'text-emerald-700',
          bgColor: 'bg-emerald-50 border-emerald-200'
        },
        social: {
          title: 'Social Pillar',
          desc: 'Assesses welfare, education, and health outcomes in coastal communities.',
          color: 'text-indigo-700',
          bgColor: 'bg-indigo-50 border-indigo-200'
        }
      };
    } else {
      return {
        coastal_village: {
          title: 'Coastal Village Dimension',
          desc: 'Analyzes distribution, scale, and sector-orientation (Fisheries, Aquaculture, Tourism) of coastal villages across Indonesian provinces using 2025 BPS Territory data.',
          color: 'text-sky-700',
          bgColor: 'bg-sky-50 border-sky-200'
        },
        fisheries: {
          title: 'Fisheries Dimension',
          desc: 'Measuring fisheries management and smallholder integration (currently blank/under development).',
          color: 'text-sky-750',
          bgColor: 'bg-sky-50 border-sky-200'
        },
        aquaculture: {
          title: 'Aquaculture Dimension',
          desc: 'Assesses aquaculture carrying capacity and coastal smallholder livelihoods (currently blank/under development).',
          color: 'text-amber-700',
          bgColor: 'bg-amber-50 border-amber-200'
        },
        tourism: {
          title: 'Tourism Dimension',
          desc: 'Highlights the locations that have or will potentially have tourism management plans. Regions with plans are marked green; others are marked red.',
          color: 'text-emerald-700',
          bgColor: 'bg-emerald-50 border-emerald-200'
        },
        conservation: {
          title: 'Conservation Dimension (EVIKA)',
          desc: 'Evaluasi Efektivitas Pengelolaan Kawasan Konservasi (EVIKA) is the standardized evaluation tool of Indonesia\'s Ministry of Marine Affairs and Fisheries (KKP) measuring marine conservation area management effectiveness across governance, resources, targets, and socio-economic dimensions.',
          color: 'text-purple-700',
          bgColor: 'bg-purple-50 border-purple-200'
        }
      };
    }
  }, [activeFramework]);

  const activeMapDimensionInfo = useMemo(() => {
    if (selectedSubdimensionId) {
      const config = activeFramework === 'mfbei' ? subdimensionConfigs[selectedSubdimensionId] : ibeiSubdimensionConfigs[selectedSubdimensionId];
      return {
        title: config?.title || selectedSubdimensionId,
        desc: config?.desc || '',
        color: config?.color || 'text-sky-750',
        bgColor: config?.bgColor || 'bg-sky-50 border-sky-200'
      };
    }
    return dimensions[selectedDimension as keyof typeof dimensions];
  }, [selectedSubdimensionId, selectedDimension, dimensions, activeFramework]);

  // Derived Coastal Village measures computation across live dataset
  const villageDataSummary = useMemo(() => {
    const valid: Array<{
      id: string;
      name: string;
      coastalVillages: number;
      sectorVillages: number;
      share: number;
    }> = [];

    fullyCalculatedProvinces.forEach((p) => {
      const stats = coastalVillageStats[p.id];
      if (stats && stats.totalCoastalVillages > 0) {
        let secCount = 0;
        if (villageSector === 'fisheries') secCount = stats.fisheryVillages || 0;
        else if (villageSector === 'aquaculture') secCount = stats.aquacultureVillages || 0;
        else if (villageSector === 'tourism') secCount = stats.marineTourismVillages || 0;

        const share = (secCount / stats.totalCoastalVillages) * 100;
        valid.push({
          id: p.id,
          name: p.name,
          coastalVillages: stats.totalCoastalVillages,
          sectorVillages: secCount,
          share
        });
      }
    });

    const N = valid.length;

    if (N === 0) {
      return {
        N: 0,
        t1Cut: 0,
        t2Cut: 0,
        medianShare: 0,
        provinceDataMap: {} as Record<string, any>
      };
    }

    // Tertiles of absolute count of sector villages
    const sortedByVolume = [...valid].sort((a, b) => a.sectorVillages - b.sectorVillages);
    const t1Idx = Math.floor(N / 3);
    const t2Idx = Math.floor((2 * N) / 3);

    const t1Cut = sortedByVolume[t1Idx] ? sortedByVolume[t1Idx].sectorVillages : 0;
    const t2Cut = sortedByVolume[t2Idx] ? sortedByVolume[t2Idx].sectorVillages : 0;

    // Median share
    const sortedByShare = [...valid].sort((a, b) => a.share - b.share);
    let medianShare = 0;
    if (N % 2 === 1) {
      medianShare = sortedByShare[Math.floor(N / 2)].share;
    } else {
      const m1 = sortedByShare[N / 2 - 1].share;
      const m2 = sortedByShare[N / 2].share;
      medianShare = (m1 + m2) / 2;
    }

    const provinceDataMap: Record<string, {
      coastalVillages: number;
      sectorVillages: number;
      share: number;
      scaleTier: 'High volume' | 'Moderate volume' | 'Low volume';
      quadrantKey: 'q1' | 'q2' | 'q3' | 'q4';
      quadrantLabel: string;
      colorHex: string;
      markerRadius: number;
    }> = {};

    valid.forEach((p) => {
      let scaleTier: 'High volume' | 'Moderate volume' | 'Low volume' = 'Low volume';
      let markerRadius = 6;
      if (p.sectorVillages > t2Cut) {
        scaleTier = 'High volume';
        markerRadius = 11;
      } else if (p.sectorVillages > t1Cut) {
        scaleTier = 'Moderate volume';
        markerRadius = 8.5;
      } else {
        scaleTier = 'Low volume';
        markerRadius = 6;
      }

      const highShare = p.share >= medianShare;
      const highVol = p.sectorVillages > t1Cut;

      let quadrantKey: 'q1' | 'q2' | 'q3' | 'q4' = 'q4';
      let quadrantLabel = '';
      let colorHex = '#64748b';

      if (highShare && highVol) {
        quadrantKey = 'q1';
        quadrantLabel = `Established ${villageSector} coast`;
        colorHex = '#0f766e'; // Teal
      } else if (highShare && !highVol) {
        quadrantKey = 'q2';
        quadrantLabel = 'Concentrated / small coastline';
        colorHex = '#4f46e5'; // Indigo
      } else if (!highShare && highVol) {
        quadrantKey = 'q3';
        quadrantLabel = `Large coastline, low ${villageSector} penetration`;
        colorHex = '#d97706'; // Amber
      } else {
        quadrantKey = 'q4';
        quadrantLabel = `Minimal ${villageSector} activity`;
        colorHex = '#64748b'; // Slate
      }

      provinceDataMap[p.id] = {
        coastalVillages: p.coastalVillages,
        sectorVillages: p.sectorVillages,
        share: p.share,
        scaleTier,
        quadrantKey,
        quadrantLabel,
        colorHex,
        markerRadius
      };
    });

    return {
      N,
      t1Cut,
      t2Cut,
      medianShare,
      provinceDataMap
    };
  }, [villageSector, fullyCalculatedProvinces]);

  // Score stats
  const stats = useMemo(() => {
    const list = fullyCalculatedProvinces.map(p => ({ 
      name: p.name, 
      score: getProvinceScore(p, activeMapDimension) 
    }));
    list.sort((a, b) => b.score - a.score);
    
    const sum = list.reduce((acc, curr) => acc + curr.score, 0);
    const avg = parseFloat((sum / list.length).toFixed(3));
    
    return {
      highest: list[0],
      lowest: list[list.length - 1],
      average: avg,
      allSorted: list
    };
  }, [activeMapDimension, fullyCalculatedProvinces]);

  // Handle Copy Citation
  const handleCopyCitation = () => {
    const citationText = `S.W. Trenggono, I. Meilano, H. Latief, D.C. Simamora, A. Sabina, F.Y. Arthatiani, I.N. Radiarta, "Developing a marine and fisheries blue economy index for Indonesia: A comprehensive assessment framework," Sustainable Futures, Volume 10, 2025, 101440, ISSN 2666-1888, https://doi.org/10.1016/j.sftr.2025.101440.`;
    navigator.clipboard.writeText(citationText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  // Color mapper matching the exact look of the research paper screenshot
  const getScoreColorHex = (score: number, dim: string = 'composite') => {
    if (activeFramework === 'policy') {
      if (dim === 'tourism') {
        if (score === 1.0) return '#059669'; // Green (emerald-600)
        return '#f43f5e'; // Red (rose-500)
      }
      if (dim === 'composite') {
        // Average score of tourism and conservation. Let's color-code based on the composite average.
        if (score >= 0.75) return '#059669';
        if (score >= 0.50) return '#84cc16';
        if (score >= 0.25) return '#facc15';
        return '#f43f5e';
      }
      if (dim === 'conservation') {
        if (score === 0.0) return '#cbd5e1'; // slate-300 / No Data
        if (score >= 0.85) return '#fbbf24'; // Gold
        if (score >= 0.50) return '#94a3b8'; // Silver (slate-400 / silver)
        return '#cd7f32'; // Bronze
      }
      return '#cbd5e1'; // slate-300 for undeveloped dimensions
    }
    if (dim === 'composite' || dim === 'policy' || dim === 'ecology' || dim === 'economy' || dim === 'social') {
      if (score >= 0.81) return '#059669'; // Dark Green (emerald-600)
      if (score >= 0.61) return '#84cc16'; // Light Green (lime-500)
      if (score >= 0.41) return '#facc15'; // Sandy Yellow (yellow-400)
      if (score >= 0.21) return '#fb923c'; // Peach Orange (orange-400)
      return '#f43f5e'; // Coral Red (rose-500)
    }
    // Subdimension-specific visual category mapping:
    if (score >= 0.8) return '#0369a1'; // Deep sky blue
    if (score >= 0.6) return '#0284c7'; // Medium blue
    if (score >= 0.45) return '#059669'; // Emerald
    if (score >= 0.4) return '#facc15'; // Yellow
    if (score >= 0.3) return '#fb923c'; // Orange
    return '#ef4444'; // Red
  };

  const getScoreBgClass = (score: number, dim: string = 'composite') => {
    if (activeFramework === 'policy') {
      if (dim === 'tourism') {
        if (score === 1.0) return 'bg-emerald-600 text-white';
        return 'bg-rose-500 text-white';
      }
      if (dim === 'composite') {
        if (score >= 0.75) return 'bg-emerald-600 text-white';
        if (score >= 0.50) return 'bg-lime-500 text-slate-900';
        if (score >= 0.25) return 'bg-yellow-400 text-slate-900';
        return 'bg-rose-500 text-white';
      }
      if (dim === 'conservation') {
        if (score === 0.0) return 'bg-slate-200 text-slate-500';
        if (score >= 0.85) return 'bg-amber-500 text-white'; // Gold
        if (score >= 0.50) return 'bg-slate-400 text-white'; // Silver
        return 'bg-amber-800 text-white'; // Bronze
      }
      return 'bg-slate-200 text-slate-500';
    }
    if (dim === 'composite' || dim === 'policy' || dim === 'ecology' || dim === 'economy' || dim === 'social') {
      if (score >= 0.81) return 'bg-emerald-600 text-white';
      if (score >= 0.61) return 'bg-lime-500 text-slate-900';
      if (score >= 0.41) return 'bg-yellow-400 text-slate-900';
      if (score >= 0.21) return 'bg-orange-400 text-white';
      return 'bg-rose-500 text-white';
    }
    if (score >= 0.8) return 'bg-sky-700 text-white';
    if (score >= 0.6) return 'bg-sky-500 text-white';
    if (score >= 0.45) return 'bg-emerald-500 text-white';
    if (score >= 0.4) return 'bg-yellow-400 text-slate-900';
    if (score >= 0.3) return 'bg-orange-400 text-white';
    return 'bg-red-500 text-white';
  };

  // Filter and Search table
  const filteredProvinces = useMemo(() => {
    return fullyCalculatedProvinces.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIsland = selectedIsland === 'all' || p.island === selectedIsland;
      return matchesSearch && matchesIsland;
    });
  }, [fullyCalculatedProvinces, searchQuery, selectedIsland]);

  const handleMouseMove = (e: React.MouseEvent, province: ProvinceData) => {
    const svgRect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - svgRect.left + 15;
    const y = e.clientY - svgRect.top - 50;
    setTooltipPos({ x, y });
    setHoveredProvince(province);
  };

  // Chart data for comparing top and bottom 5 provinces for selected dimension or subdimension
  const chartData = useMemo(() => {
    const sorted = [...fullyCalculatedProvinces].sort((a, b) => 
      getProvinceScore(b, activeMapDimension) - getProvinceScore(a, activeMapDimension)
    );
    // Top 5 and Bottom 5
    const top = sorted.slice(0, 5);
    const bottom = sorted.slice(-5).reverse();
    return {
      top,
      bottom
    };
  }, [fullyCalculatedProvinces, activeMapDimension]);

  // Radar chart data for selected province
  const radarData = useMemo(() => {
    if (!selectedProvince) return [];
    
    if (activeFramework === 'mfbei') {
      const avgPolicy = parseFloat((provincesData.reduce((sum, p) => sum + p.policy, 0) / provincesData.length).toFixed(3));
      const avgEcology = parseFloat((provincesData.reduce((sum, p) => sum + p.ecology, 0) / provincesData.length).toFixed(3));
      const avgEconomy = parseFloat((provincesData.reduce((sum, p) => sum + p.economy, 0) / provincesData.length).toFixed(3));
      const avgSocial = parseFloat((provincesData.reduce((sum, p) => sum + p.social, 0) / provincesData.length).toFixed(3));

      return [
        { subject: 'Policy', [selectedProvince.name]: selectedProvince.policy, 'National Avg': avgPolicy },
        { subject: 'Ecology', [selectedProvince.name]: selectedProvince.ecology, 'National Avg': avgEcology },
        { subject: 'Economy', [selectedProvince.name]: selectedProvince.economy, 'National Avg': avgEconomy },
        { subject: 'Social', [selectedProvince.name]: selectedProvince.social, 'National Avg': avgSocial },
      ];
    } else if (activeFramework === 'ibei') {
      const ibeiList = fullyCalculatedProvinces;
      const avgEconomic = parseFloat((ibeiList.reduce((sum, p) => sum + (p as any).economic, 0) / ibeiList.length).toFixed(3));
      const avgEnvironmental = parseFloat((ibeiList.reduce((sum, p) => sum + (p as any).environmental, 0) / ibeiList.length).toFixed(3));
      const avgSocial = parseFloat((ibeiList.reduce((sum, p) => sum + (p as any).social, 0) / ibeiList.length).toFixed(3));

      return [
        { subject: 'Economic', [selectedProvince.name]: (selectedProvince as any).economic, 'National Avg': avgEconomic },
        { subject: 'Environmental', [selectedProvince.name]: (selectedProvince as any).environmental, 'National Avg': avgEnvironmental },
        { subject: 'Social', [selectedProvince.name]: (selectedProvince as any).social, 'National Avg': avgSocial },
      ];
    } else {
      // activeFramework === 'policy'
      const policyList = fullyCalculatedProvinces;
      const avgTourism = parseFloat((policyList.reduce((sum, p) => sum + (p as any).tourism, 0) / policyList.length).toFixed(3));
      // Average for conservation is the average among provinces with non-zero (i.e. evaluated) scores, which we set to 0.504
      const avgConservation = 0.504;

      return [
        { subject: 'Tourism', [selectedProvince.name]: (selectedProvince as any).tourism, 'National Avg': avgTourism },
        { subject: 'Fisheries', [selectedProvince.name]: (selectedProvince as any).fisheries || 0, 'National Avg': 0.0 },
        { subject: 'Aquaculture', [selectedProvince.name]: (selectedProvince as any).aquaculture || 0, 'National Avg': 0.0 },
        { subject: 'Conservation', [selectedProvince.name]: (selectedProvince as any).conservation || 0, 'National Avg': avgConservation },
      ];
    }
  }, [selectedProvince, activeFramework, fullyCalculatedProvinces]);

  return (
    <div className="space-y-10">
      {/* Dynamic Header Section */}
      <section className="space-y-4 max-w-4xl relative">
        <span className="text-[10px] font-bold text-sky-700 uppercase tracking-[0.25em] block font-mono">
          INDONESIAN RESEARCH FRAMEWORK
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-black tracking-tight text-sky-950 leading-[1.08]">
          Marine & Fisheries <br className="hidden sm:inline" />
          <span className="text-sky-700 font-normal italic">Blue Economy Index Map</span>
        </h1>
        <p className="text-slate-650 text-sm md:text-base leading-relaxed font-sans max-w-3xl">
          A unified geospatial pipeline overlay creating the 'where to invest' map. Using an interactive visualization of the <strong>Marine and Fisheries Blue Economy Index (MFBEI)</strong>, <strong>Indonesia Blue Economy Index (IBEI)</strong>, and geospatial data from the <strong>KKP</strong>, <strong>SIDAKO</strong>, and <strong>KPEK</strong>, source insights for investments sourcing and due diligence. To explore the provincial scores across the policy, ecological, commercial, and gender-inclusive dimensions, and dive deeper into the current state of financing and gaps experienced in these areas, by location and by industry.
        </p>
      </section>

      {/* Framework Selector Tabs */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-slate-50 p-3 rounded-2xl border border-slate-150">
        <div className="space-y-0.5 px-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">Select Methodology</span>
          <p className="text-xs font-semibold text-slate-700">Choose which index map visualization model to display:</p>
        </div>
        <div className="flex bg-white rounded-xl p-1 border border-slate-200/60 shadow-xxs w-full sm:w-auto">
          <button
            onClick={() => {
              setActiveFramework('policy');
              setSelectedDimension('coastal_village');
              setSelectedSubdimensionId(null);
              setActiveSubdimCategory('coastal_village' as any);
              setSelectedSubdimId(`coastal_village_${villageSector}`);
            }}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              activeFramework === 'policy'
                ? 'bg-sky-950 text-white shadow-xxs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            IIX Research Data
          </button>
          <button
            onClick={() => {
              setActiveFramework('mfbei');
              setSelectedDimension('composite');
              setSelectedSubdimensionId(null);
              setActiveSubdimCategory('policy');
              setSelectedSubdimId('marine_policy');
            }}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              activeFramework === 'mfbei'
                ? 'bg-sky-950 text-white shadow-xxs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            MFBEI (KKP 2025)
          </button>
          <button
            onClick={() => {
              setActiveFramework('ibei');
              setSelectedDimension('composite');
              setSelectedSubdimensionId(null);
              setActiveSubdimCategory('economic');
              setSelectedSubdimId('capture_fisheries');
            }}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              activeFramework === 'ibei'
                ? 'bg-sky-950 text-white shadow-xxs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            IBEI (Bappenas Normalized)
          </button>
        </div>
      </div>

      {/* Interactive Dashboard Container */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Map and Controls (8 Cols) */}
        <div className="xl:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xxs space-y-6">
            
            {/* Dimension Selection Pill Filters */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Select Index Dimension
                </span>
                <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 border border-sky-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Activity className="h-3 w-3 animate-pulse" /> Live Dimension Mapping
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(dimensions) as (keyof typeof dimensions)[]).map((dimKey) => {
                  const dimKeyStr = dimKey as string;
                  const isActive = selectedSubdimensionId 
                    ? (activeFramework === 'mfbei'
                        ? (selectedSubdimensionId === 'marine_policy' && dimKey === 'policy') ||
                          (['blue_carbon', 'habitat_quality', 'biodiversity', 'captured_fisheries', 'marine_culture', 'coastal_surveillance', 'marine_plastic'].includes(selectedSubdimensionId) && dimKey === 'ecology') ||
                          (['fisheries_economy_status', 'tourism', 'fisheries_infrastructure', 'fisheries_aquaculture_revenue'].includes(selectedSubdimensionId) && dimKey === 'economy') ||
                          (['socio_governance', 'marine_education', 'social_capital'].includes(selectedSubdimensionId) && dimKey === 'social')
                        : (['capture_fisheries', 'marine_industry', 'trade_transport', 'marine_tourism', 'technology', 'governance'].includes(selectedSubdimensionId) && dimKey === 'economic') ||
                          (['resource_quality', 'renewable_energy'].includes(selectedSubdimensionId) && dimKey === 'environmental') ||
                          (['welfare', 'education', 'health'].includes(selectedSubdimensionId) && dimKey === 'social')
                      )
                    : selectedDimension === dimKey;
                  return (
                    <button
                      key={dimKeyStr}
                      onClick={() => {
                        setSelectedDimension(dimKeyStr);
                        setSelectedSubdimensionId(null);
                        if (dimKeyStr === 'coastal_village') {
                          setActiveSubdimCategory('coastal_village');
                          setSelectedSubdimId(`coastal_village_${villageSector}`);
                        } else if (['tourism', 'fisheries', 'aquaculture', 'conservation'].includes(dimKeyStr)) {
                          setActiveSubdimCategory(dimKeyStr as any);
                          const firstSubdim = (policySubdimensionsData as any)[dimKeyStr]?.[0];
                          if (firstSubdim) setSelectedSubdimId(firstSubdim.id);
                        }
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-250 cursor-pointer flex items-center gap-2 border ${
                        isActive
                          ? 'bg-sky-950 text-white border-sky-950 shadow-xxs scale-[1.02]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {dimKeyStr === 'composite' && <Globe className="h-3.5 w-3.5" />}
                      {(dimKeyStr === 'policy' || dimKeyStr === 'environmental') && <Scale className="h-3.5 w-3.5" />}
                      {(dimKeyStr === 'ecology' || dimKeyStr === 'tourism') && <Award className="h-3.5 w-3.5" />}
                      {(dimKeyStr === 'economy' || dimKeyStr === 'economic' || dimKeyStr === 'fisheries') && <TrendingUp className="h-3.5 w-3.5 animate-pulse" />}
                      {(dimKeyStr === 'social' || dimKeyStr === 'conservation') && <BookOpen className="h-3.5 w-3.5" />}
                      {dimKeyStr === 'aquaculture' && <Anchor className="h-3.5 w-3.5" />}
                      {dimKeyStr === 'coastal_village' && <Building className="h-3.5 w-3.5" />}
                      {dimKeyStr === 'composite' 
                        ? (activeFramework === 'mfbei' ? 'Composite Avg' : activeFramework === 'ibei' ? 'Composite IBEI' : 'IIX Research Data') 
                        : dimKeyStr === 'coastal_village' ? 'Coastal Village Dimension' : dimKeyStr.charAt(0).toUpperCase() + dimKeyStr.slice(1) + ' Dimension'}
                    </button>
                  );
                })}
              </div>

              {/* Secondary Sector Toggle when Coastal Village Dimension is Selected */}
              {activeFramework === 'policy' && selectedDimension === 'coastal_village' && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-3 pt-3 border-t border-sky-100 bg-sky-50/60 p-3 rounded-xl border border-sky-200/80">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-950 shrink-0">
                    <Filter className="h-4 w-4 text-sky-700" />
                    <span>Coastal Sector:</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(['fisheries', 'aquaculture', 'tourism'] as const).map((sec) => {
                      const isSecActive = villageSector === sec;
                      return (
                        <button
                          key={sec}
                          onClick={() => {
                            setVillageSector(sec);
                            if (selectedDimension === 'coastal_village' || activeSubdimCategory === 'coastal_village') {
                              setSelectedSubdimId(`coastal_village_${sec}`);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                            isSecActive
                              ? 'bg-sky-900 text-white shadow-xxs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {sec === 'fisheries' && <Fish className="h-3.5 w-3.5" />}
                          {sec === 'aquaculture' && <Anchor className="h-3.5 w-3.5" />}
                          {sec === 'tourism' && <Palmtree className="h-3.5 w-3.5" />}
                          {sec.charAt(0).toUpperCase() + sec.slice(1)}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono italic sm:ml-auto">
                    Non-exclusive sectors (shares sum &gt; 100%)
                  </span>
                </div>
              )}

              {/* Styled Subdimensions Dropdown */}
              {activeFramework !== 'policy' && (
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mt-3 pt-3 border-t border-slate-100">
                  <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    Or select a subdimension:
                  </span>
                  <div className="relative w-full sm:w-72">
                    <select
                      value={selectedSubdimensionId || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val) {
                          setSelectedSubdimensionId(val);
                          if (activeFramework === 'mfbei') {
                            let category: 'policy' | 'ecology' | 'economy' | 'social' = 'policy';
                            if (['blue_carbon', 'habitat_quality', 'biodiversity', 'captured_fisheries', 'marine_culture', 'coastal_surveillance', 'marine_plastic'].includes(val)) category = 'ecology';
                            else if (['fisheries_economy_status', 'tourism', 'fisheries_infrastructure', 'fisheries_aquaculture_revenue'].includes(val)) category = 'economy';
                            else if (['socio_governance', 'marine_education', 'social_capital'].includes(val)) category = 'social';
                            setActiveSubdimCategory(category);
                            setSelectedSubdimId(val);
                          } else {
                            let category: 'economic' | 'environmental' | 'social' = 'economic';
                            if (['resource_quality', 'renewable_energy'].includes(val)) category = 'environmental';
                            else if (['welfare', 'education', 'health'].includes(val)) category = 'social';
                            setActiveSubdimCategory(category as any);
                            setSelectedSubdimId(val);
                          }
                        } else {
                          setSelectedSubdimensionId(null);
                        }
                      }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-xs font-bold text-slate-700 focus:bg-white focus:outline-hidden cursor-pointer"
                    >
                      <option value="">-- Choose a Subdimension to Map --</option>
                      {activeFramework === 'mfbei' ? (
                        <>
                          <optgroup label="Policy Dimension">
                            <option value="marine_policy">Marine Policy</option>
                          </optgroup>
                          <optgroup label="Ecology Dimension">
                            <option value="blue_carbon">Blue Carbon</option>
                            <option value="habitat_quality">Habitat Quality</option>
                            <option value="biodiversity">Biodiversity</option>
                            <option value="captured_fisheries">Capture Fisheries</option>
                            <option value="marine_culture">Mariculture</option>
                            <option value="coastal_surveillance">Coastal Surveillance</option>
                            <option value="marine_plastic">Marine Plastic Waste Management</option>
                          </optgroup>
                          <optgroup label="Economy Dimension">
                            <option value="fisheries_economy_status">Fisheries Economy Status</option>
                            <option value="tourism">Tourism</option>
                            <option value="fisheries_infrastructure">Fisheries Infrastructure</option>
                            <option value="fisheries_aquaculture_revenue">Fisheries & Aquaculture Revenue</option>
                          </optgroup>
                          <optgroup label="Social Dimension">
                            <option value="socio_governance">Socio-Governance Index</option>
                            <option value="marine_education">Marine Education</option>
                            <option value="social_capital">Social Capital</option>
                          </optgroup>
                        </>
                      ) : (
                        <>
                          <optgroup label="Economic Pillar">
                            <option value="capture_fisheries">Capture Fisheries & Aquaculture</option>
                            <option value="marine_industry">Marine-based Industry</option>
                            <option value="trade_transport">Trade, Transport & Logistics</option>
                            <option value="marine_tourism">Marine-based Tourism</option>
                            <option value="technology">Industrial Fishing</option>
                            <option value="governance">Fish Auction Places (TPI)</option>
                          </optgroup>
                          <optgroup label="Environmental Pillar">
                            <option value="resource_quality">Marine Resource Quality & Conservation</option>
                            <option value="renewable_energy">Renewable Energy</option>
                          </optgroup>
                          <optgroup label="Social Pillar">
                            <option value="welfare">Welfare</option>
                            <option value="education">Education</option>
                            <option value="health">Health</option>
                          </optgroup>
                        </>
                      )}
                    </select>
                  </div>
                </div>
              )}
            </div>
 
            {/* Current Dimension Explanation */}
            <div className={`p-4 rounded-2xl border ${activeMapDimensionInfo.bgColor} flex items-start gap-3.5`}>
              <Info className={`h-5 w-5 shrink-0 mt-0.5 ${activeMapDimensionInfo.color}`} />
              <div className="space-y-1">
                <h4 className={`text-xs font-bold uppercase tracking-wide ${activeMapDimensionInfo.color}`}>
                  About {activeMapDimensionInfo.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                  {activeMapDimensionInfo.desc}
                </p>
              </div>
            </div>
 
            {/* Interactive Map Visualizer */}
            <div className="relative border border-slate-150 rounded-2xl bg-sky-50/15 overflow-hidden p-2 md:p-4 group/map">
              
              {/* Scale Legend (Watermarked bottom left) */}
              <div className="absolute bottom-4 left-4 z-10 bg-white/95 backdrop-blur-xs border border-slate-150 p-3 rounded-xl shadow-xxs space-y-2">
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Score Range Legenda</span>
                <div className="flex items-center gap-1">
                  <div className="flex flex-col gap-1 text-[8.5px] font-mono font-bold text-slate-500">
                    {activeFramework === 'policy' ? (
                      activeMapDimension === 'coastal_village' ? (
                        <div className="space-y-2 max-w-xs">
                          <div className="flex items-center justify-between gap-2 border-b border-slate-150 pb-1">
                            <span className="font-bold text-[9.5px] text-sky-950 uppercase tracking-wide">
                              {villageSector.charAt(0).toUpperCase() + villageSector.slice(1)} Quadrants
                            </span>
                            <span className="text-[8px] font-mono text-slate-500 font-semibold">
                              Median: {villageDataSummary.medianShare.toFixed(1)}%
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-[#0f766e] shrink-0"></div>
                              <span className="text-[8.5px] text-slate-700 font-medium">Established {villageSector} coast</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-[#4f46e5] shrink-0"></div>
                              <span className="text-[8.5px] text-slate-700 font-medium">Concentrated / small coastline</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-[#d97706] shrink-0"></div>
                              <span className="text-[8.5px] text-slate-700 font-medium">Large coastline, low penetration</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-[#64748b] shrink-0"></div>
                              <span className="text-[8.5px] text-slate-700 font-medium">Minimal {villageSector} activity</span>
                            </div>
                            <div className="flex items-center gap-1.5 pt-0.5">
                              <div className="w-3 h-3 rounded-full border border-dashed border-slate-400 bg-slate-50 shrink-0"></div>
                              <span className="text-[8.5px] text-slate-400 font-medium">n/a (no recorded coastal villages)</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-150 pt-1.5 space-y-1">
                            <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              Scale Cut Points (N={villageDataSummary.N})
                            </span>
                            <div className="flex items-center gap-2 text-[8px] font-mono text-slate-600">
                              <div className="flex items-center gap-1">
                                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                                <span>Low: ≤{villageDataSummary.t1Cut}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
                                <span>Mod: {villageDataSummary.t1Cut + 1}–{villageDataSummary.t2Cut}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <div className="w-3.5 h-3.5 rounded-full bg-slate-400"></div>
                                <span>High: ≥{villageDataSummary.t2Cut + 1}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : activeMapDimension === 'conservation' ? (
                        <>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#fbbf24]"></div> <span>Gold (&gt; 85% Sustainable)</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#94a3b8]"></div> <span>Silver (50% – 85% Optimum)</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#cd7f32]"></div> <span>Bronze (&lt; 50% Minimum)</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#cbd5e1]"></div> <span>No EVIKA Area / No Data</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#059669]"></div> <span>Planning Active (1.0)</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#f43f5e]"></div> <span>No Active Plans (0.0)</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className="w-3.5 h-2.5 rounded-sm bg-[#cbd5e1]"></div> <span>Under Development (0.0)</span>
                          </div>
                        </>
                      )
                    ) : selectedSubdimensionId ? (
                      <>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-sky-700"></div> <span>0.70 – 1.00 Very High</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-sky-500"></div> <span>0.60 – 0.69 High</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-emerald-500"></div> <span>0.45 – 0.59 Medium-High</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-yellow-400"></div> <span>0.40 – 0.44 Medium</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-orange-400"></div> <span>0.30 – 0.39 Low</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-red-500"></div> <span>0.00 – 0.29 Very Low</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-emerald-600"></div> <span>0.81 – 1.00 Excellent</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-lime-500"></div> <span>0.61 – 0.80 High</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-yellow-400"></div> <span>0.41 – 0.60 Medium</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-orange-400"></div> <span>0.21 – 0.40 Low</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-3.5 h-2.5 rounded-sm bg-rose-500"></div> <span>0.00 – 0.20 Needs Aid</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35"></div>

              {/* Map SVG Canvas */}
              <svg 
                viewBox="0 0 920 420" 
                className="w-full h-auto max-h-[400px] select-none relative z-1"
                onMouseLeave={() => setHoveredProvince(null)}
              >
                {/* Coastal Outlines Backgrounds (Simplified beautiful paths) */}
                
                {/* Sumatra Silhouette */}
                <path 
                  d="M 50,70 Q 110,110 160,170 T 235,270 L 210,280 Q 150,220 90,140 T 40,80 Z" 
                  className="fill-slate-100/50 stroke-slate-200 stroke-2 hover:fill-slate-100 transition-colors"
                />
                
                {/* Java Silhouette */}
                <path 
                  d="M 245,320 L 415,330 Q 420,335 415,340 L 245,330 Q 240,325 245,320 Z" 
                  className="fill-slate-100/50 stroke-slate-200 stroke-2 hover:fill-slate-100 transition-colors"
                />

                {/* Kalimantan Silhouette */}
                <path 
                  d="M 315,140 Q 370,120 420,130 L 425,180 Q 410,225 365,220 L 320,195 Z" 
                  className="fill-slate-100/50 stroke-slate-200 stroke-2 hover:fill-slate-100 transition-colors"
                />

                {/* Sulawesi Silhouette */}
                <path 
                  d="M 480,140 L 510,140 L 525,125 L 545,135 Q 520,160 550,175 L 565,115 L 575,115 L 550,195 Q 560,215 540,220 L 520,185 L 495,230 L 480,225 Z" 
                  className="fill-slate-100/50 stroke-slate-200 stroke-2 hover:fill-slate-100 transition-colors"
                />

                {/* Papua Silhouette */}
                <path 
                  d="M 685,165 Q 730,150 780,180 L 815,190 L 815,255 L 755,245 Q 710,230 685,195 Z" 
                  className="fill-slate-100/50 stroke-slate-200 stroke-2 hover:fill-slate-100 transition-colors"
                />

                {/* Map Connections & Province Node Anchors */}
                {fullyCalculatedProvinces.map((prov) => {
                  const isCoastalVillageDim = activeFramework === 'policy' && activeMapDimension === 'coastal_village';
                  const pVillageData = isCoastalVillageDim ? villageDataSummary.provinceDataMap[prov.id] : null;

                  const score = getProvinceScore(prov, activeMapDimension, activeFramework, villageSector);
                  const color = isCoastalVillageDim
                    ? (pVillageData ? pVillageData.colorHex : '#cbd5e1')
                    : getScoreColorHex(score, activeMapDimension);
                  
                  const isSelected = selectedProvinceId === prov.id;
                  const isHovered = hoveredProvince?.id === prov.id;

                  const baseRadius = isCoastalVillageDim
                    ? (pVillageData ? pVillageData.markerRadius : 6)
                    : 6.5;

                  const nodeRadius = isSelected ? baseRadius + 2.5 : baseRadius;
                  const selectionRingRadius = baseRadius + 6;
                  const hoverRingRadius = baseRadius + 8;

                  return (
                    <g 
                      key={prov.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedProvinceId(prov.id)}
                      onMouseMove={(e) => handleMouseMove(e, prov)}
                    >
                      {/* Selection Ring */}
                      {isSelected && (
                        <circle 
                          cx={prov.x} 
                          cy={prov.y} 
                          r={selectionRingRadius} 
                          fill="none" 
                          stroke="#0c4a6e" 
                          strokeWidth="2" 
                          strokeDasharray="4 2"
                          className="animate-spin"
                          style={{ transformOrigin: `${prov.x}px ${prov.y}px`, animationDuration: '8s' }}
                        />
                      )}

                      {/* Hover Halo Ring */}
                      {isHovered && (
                        <circle 
                          cx={prov.x} 
                          cy={prov.y} 
                          r={hoverRingRadius} 
                          fill="none" 
                          stroke={color} 
                          strokeWidth="1.5" 
                          className="animate-ping opacity-60"
                          style={{ transformOrigin: `${prov.x}px ${prov.y}px` }}
                        />
                      )}

                      {/* Connection Line to Offset Text Label */}
                      {prov.labelOffset && (
                        <line 
                          x1={prov.x} 
                          y1={prov.y} 
                          x2={prov.x + prov.labelOffset.dx * 0.4} 
                          y2={prov.y + prov.labelOffset.dy * 0.4} 
                          stroke="#94a3b8" 
                          strokeWidth="0.8" 
                          strokeDasharray="2 2" 
                        />
                      )}

                      {/* Actual colored node */}
                      {isCoastalVillageDim && !pVillageData ? (
                        <circle 
                          cx={prov.x} 
                          cy={prov.y} 
                          r="6" 
                          fill="none" 
                          stroke="#94a3b8" 
                          strokeWidth="1.5" 
                          strokeDasharray="2 2" 
                          className="transition-all duration-200"
                        />
                      ) : (
                        <circle 
                          cx={prov.x} 
                          cy={prov.y} 
                          r={nodeRadius} 
                          fill={color} 
                          stroke="#ffffff" 
                          strokeWidth="1.5" 
                          className="transition-all duration-200 shadow-sm"
                        />
                      )}

                      {/* Text Label on Map for select recognizable provinces */}
                      {(prov.labelOffset || isSelected || activeMapDimension === 'conservation') && (
                        <g>
                          <text
                            x={prov.x + (prov.labelOffset?.dx || 0)}
                            y={prov.y + (prov.labelOffset?.dy || 0) - (activeMapDimension === 'conservation' ? 4 : 0)}
                            textAnchor="middle"
                            alignmentBaseline="middle"
                            className={`text-[8.5px] font-sans transition-all duration-150 ${
                              isSelected 
                                ? 'font-bold fill-sky-950 text-[9.5px]' 
                                : isHovered 
                                  ? 'font-semibold fill-slate-800' 
                                  : 'fill-slate-500 font-medium'
                            }`}
                          >
                            {prov.name}
                          </text>
                          {activeMapDimension === 'conservation' && (() => {
                            const score = prov.conservation || 0;
                            if (score > 0) {
                              const pct = Math.round(score * 100);
                              let lvl = 'Bronze';
                              if (score >= 0.85) lvl = 'Gold';
                              else if (score >= 0.50) lvl = 'Silver';
                              return (
                                <text
                                  x={prov.x + (prov.labelOffset?.dx || 0)}
                                  y={prov.y + (prov.labelOffset?.dy || 0) + 5}
                                  textAnchor="middle"
                                  alignmentBaseline="middle"
                                  className="text-[7.5px] font-mono font-black fill-purple-800"
                                >
                                  {pct}% ({lvl})
                                </text>
                              );
                            } else {
                              return (
                                <text
                                  x={prov.x + (prov.labelOffset?.dx || 0)}
                                  y={prov.y + (prov.labelOffset?.dy || 0) + 5}
                                  textAnchor="middle"
                                  alignmentBaseline="middle"
                                  className="text-[7px] font-mono font-semibold fill-slate-400"
                                >
                                  No Data
                                </text>
                              );
                            }
                          })()}
                        </g>
                      )}

                      {/* Larger invisible touch area */}
                      <circle 
                        cx={prov.x} 
                        cy={prov.y} 
                        r="18" 
                        fill="transparent" 
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Map Floating Tooltip overlay */}
              <AnimatePresence>
                {hoveredProvince && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ 
                      position: 'absolute', 
                      left: tooltipPos.x, 
                      top: tooltipPos.y,
                      pointerEvents: 'none'
                    }}
                    className="bg-slate-900 text-white rounded-xl p-3.5 shadow-md border border-slate-850 space-y-1.5 z-30 min-w-44"
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1 gap-2">
                      <span className="font-serif font-bold text-xs text-slate-100">{hoveredProvince.name}</span>
                      <span className="text-[8px] font-mono text-slate-400 font-extrabold uppercase bg-slate-850 px-1.5 py-0.5 rounded-sm">{hoveredProvince.island}</span>
                    </div>
                    {activeMapDimension === 'coastal_village' ? (
                      (() => {
                        const hData = villageDataSummary.provinceDataMap[hoveredProvince.id];
                        const secName = villageSector.charAt(0).toUpperCase() + villageSector.slice(1);
                        if (!hData) {
                          return (
                            <div className="text-[10px] text-slate-300 font-mono italic py-1">
                              n/a — no recorded coastal villages
                            </div>
                          );
                        }
                        return (
                          <div className="space-y-1 text-[10px] font-sans pt-1">
                            <div className="flex justify-between gap-3 text-slate-300">
                              <span>Coastal Villages:</span>
                              <span className="font-mono font-bold text-white">{hData.coastalVillages.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-3 text-slate-300">
                              <span>{secName} Villages:</span>
                              <span className="font-mono font-bold text-sky-300">{hData.sectorVillages.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-3 text-slate-300">
                              <span>Sector Share:</span>
                              <span className="font-mono font-bold text-emerald-400">{hData.share.toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between gap-3 text-slate-300">
                              <span>Scale Tier:</span>
                              <span className="font-mono font-bold text-amber-300">{hData.scaleTier}</span>
                            </div>
                            <div className="pt-1 border-t border-slate-800 text-[9.5px] font-medium italic text-sky-200">
                              {hData.quadrantLabel}
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <>
                        <div className="flex justify-between items-center text-xs gap-3">
                          <span className="text-slate-400 font-mono text-[9px] truncate max-w-[120px]">
                            {selectedSubdimensionId ? activeMapDimensionInfo.title : "Dimension Score"}:
                          </span>
                          <span className="font-bold font-mono text-sky-400 shrink-0">
                            {selectedSubdimensionId 
                              ? formatProvinceScore(getProvinceScore(hoveredProvince, activeMapDimension, activeFramework, villageSector), activeMapDimension)
                              : getProvinceScore(hoveredProvince, activeMapDimension, activeFramework, villageSector).toFixed(3)
                            }
                          </span>
                        </div>
                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-sky-400" 
                            style={{ width: `${getProvinceScore(hoveredProvince, activeMapDimension, activeFramework, villageSector) * 100}%` }}
                          ></div>
                        </div>
                      </>
                    )}
                    <div className="text-[8px] font-mono text-slate-400 font-semibold italic text-right block">
                      Click node to inspect profile
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Province Insights Row */}
            <AnimatePresence mode="wait">
              {selectedProvince ? (
                <motion.div
                  key={`insights-${selectedProvince.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-150 items-stretch"
                >
                  {/* Column 1: Index Breakdown or Tourism Planning Details */}
                  <div className={`bg-slate-50/50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between ${activeFramework === 'policy' ? 'md:col-span-3 space-y-4' : 'space-y-3'}`}>
                    {activeFramework === 'policy' ? (
                      (() => {
                        if (activeMapDimension === 'coastal_village') {
                          const pData = villageDataSummary.provinceDataMap[selectedProvince.id];
                          const secName = villageSector.charAt(0).toUpperCase() + villageSector.slice(1);
                          return (
                            <div className="space-y-4 w-full">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-3">
                                <div>
                                  <span className="text-[10.5px] font-mono font-bold uppercase text-sky-700 block tracking-wider">
                                    IIX Research Data — Coastal Village Dimension ({secName} Sector)
                                  </span>
                                  <h3 className="text-lg font-serif font-black text-slate-900 mt-0.5">
                                    Coastal Village Profile — {selectedProvince.name}
                                  </h3>
                                </div>
                                {pData && (
                                  <div className="flex items-center gap-2">
                                    <span className="px-3 py-1 rounded-full text-[10.5px] font-bold font-mono text-white shadow-xxs" style={{ backgroundColor: pData.colorHex }}>
                                      {pData.quadrantLabel}
                                    </span>
                                  </div>
                                )}
                              </div>

                              {pData ? (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1 shadow-3xs">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                                      {secName} Villages
                                    </span>
                                    <div className="text-2xl font-serif font-black text-slate-900">
                                      {pData.sectorVillages.toLocaleString()}
                                    </div>
                                    <p className="text-[10.5px] text-slate-500 font-medium">
                                      out of {pData.coastalVillages.toLocaleString()} total coastal villages
                                    </p>
                                  </div>

                                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1 shadow-3xs">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                                      Sector Village Share
                                    </span>
                                    <div className="text-2xl font-serif font-black text-sky-950">
                                      {pData.share.toFixed(1)}%
                                    </div>
                                    <p className="text-[10.5px] text-slate-500 font-medium">
                                      National Median Share: {villageDataSummary.medianShare.toFixed(1)}%
                                    </p>
                                  </div>

                                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1 shadow-3xs">
                                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                                      Scale Tier
                                    </span>
                                    <div className="text-lg font-bold text-slate-850">
                                      {pData.scaleTier}
                                    </div>
                                    <p className="text-[10.5px] text-slate-500 font-medium">
                                      Tertile cut points: ≤{villageDataSummary.t1Cut} / {villageDataSummary.t1Cut + 1}–{villageDataSummary.t2Cut} / ≥{villageDataSummary.t2Cut + 1}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                <div className="p-4 bg-slate-100 rounded-xl text-xs font-semibold text-slate-500">
                                  No recorded coastal villages for {selectedProvince.name} (n/a). Excluded from calculations.
                                </div>
                              )}
                            </div>
                          );
                        }

                        if (activeMapDimension === 'conservation') {
                          // EVIKA Profile
                          const score = (selectedProvince as any).conservation || 0;
                          const scorePct = Math.round(score * 100);
                          const nationalAvg = 50.4;
                          const isHigher = scorePct >= nationalAvg;
                          
                          let badgeColor = 'bg-slate-100 text-slate-600 border-slate-200';
                          let levelText = 'No Designated Area / No Data';
                          if (score >= 0.85) {
                            badgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
                            levelText = 'Gold (Sustainable Management)';
                          } else if (score >= 0.50) {
                            badgeColor = 'bg-slate-100 text-slate-700 border-slate-300';
                            levelText = 'Silver (Optimum Management)';
                          } else if (score > 0) {
                            badgeColor = 'bg-amber-900/10 text-amber-900 border-amber-900/25';
                            levelText = 'Bronze (Minimum Management)';
                          }

                          return (
                            <div className="space-y-4 w-full">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-3">
                                <div>
                                  <span className="text-[10.5px] font-mono font-bold uppercase text-purple-700 block tracking-wider">
                                    IIX Research Data — Conservation Effectiveness
                                  </span>
                                  <h3 className="text-lg font-serif font-black text-slate-900 mt-0.5">
                                    EVIKA Conservation Management Profile — {selectedProvince.name}
                                  </h3>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className={`px-3 py-1 rounded-full text-[10.5px] font-bold font-mono border ${badgeColor}`}>
                                    EVIKA level: {levelText}
                                  </span>
                                </div>
                              </div>

                              {/* Management Score Panel */}
                              <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-100 space-y-4 shadow-3xs">
                                <div className="space-y-2">
                                  <span className="text-[9.5px] font-mono font-bold uppercase text-purple-700 tracking-wider block">Management Score</span>
                                  {score > 0 ? (
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-4xl font-serif font-black text-purple-950">{scorePct}%</span>
                                      <span className="text-xs font-mono font-bold text-slate-400">Avg EVIKA</span>
                                    </div>
                                  ) : (
                                    <div className="text-sm font-bold text-slate-500 py-2">
                                      No Active/Evaluated MPAs
                                    </div>
                                  )}
                                </div>

                                {score > 0 && (
                                  <div className="space-y-1.5">
                                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden relative">
                                      <div 
                                        className="h-full bg-purple-600 rounded-full" 
                                        style={{ width: `${scorePct}%` }}
                                      ></div>
                                      <div 
                                        className="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-1" 
                                        style={{ left: `${nationalAvg}%` }}
                                        title={`National Avg: ${nationalAvg}%`}
                                      ></div>
                                    </div>
                                    <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                                      <span>0%</span>
                                      <span className="text-slate-500">Nat'l Avg: {nationalAvg}%</span>
                                      <span>100%</span>
                                    </div>
                                  </div>
                                )}

                                <div className="pt-3 border-t border-purple-100 text-xs font-medium text-slate-600 leading-relaxed">
                                  {score > 0 ? (
                                    <span>
                                      {selectedProvince.name}'s marine conservation management is rated <strong>{scorePct}%</strong>, which is <span className="text-purple-700 font-bold">{isHigher ? 'above' : 'below'}</span> the national average of <strong>{nationalAvg}%</strong>.
                                    </span>
                                  ) : (
                                    <span>
                                      This province has no marine protected areas that have been formally designated and evaluated under the Ministry's EVIKA assessment program yet.
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Detailed MPA Table Section */}
                              {(() => {
                                const matchingAreas = evikaAreas.filter(area => area.provinceId === selectedProvince.id);
                                return (
                                  <div className="pt-5 border-t border-slate-200 space-y-4">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                      <div>
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-purple-950 flex items-center gap-2">
                                          <FileSpreadsheet className="h-4.5 w-4.5 text-purple-700" /> Designated Marine Protected Areas (MPAs) & EVIKA Ratings
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-0.5 font-medium">
                                          Individual marine and aquatic conservation areas assessed by KKP under the EVIKA framework.
                                        </p>
                                      </div>
                                      <div className="flex items-center gap-1.5 text-[10.5px] font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg">
                                        <span>Total Evaluated Areas in {selectedProvince.name}:</span>
                                        <span className="text-purple-700 text-xs font-black">{matchingAreas.length}</span>
                                      </div>
                                    </div>

                                    {matchingAreas.length > 0 ? (
                                      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-3xs bg-white">
                                        <table className="w-full text-left border-collapse">
                                          <thead>
                                            <tr className="bg-slate-50/80 border-b border-slate-200 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                                              <th className="py-3 px-4">Conservation Area (English / Indonesian)</th>
                                              <th className="py-3 px-4 text-center">Score</th>
                                              <th className="py-3 px-4 text-center">Rating</th>
                                              <th className="py-3 px-4 text-center">Year</th>
                                              <th className="py-3 px-4 text-center">Authority</th>
                                              <th className="py-3 px-4 text-right">Area (Ha)</th>
                                              <th className="py-3 px-4">Type</th>
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-150">
                                            {matchingAreas.map((area) => {
                                              let ratingBadge = '';
                                              if (area.rating === 'Gold') ratingBadge = 'bg-amber-100 text-amber-800 border-amber-300';
                                              else if (area.rating === 'Silver') ratingBadge = 'bg-slate-100 text-slate-700 border-slate-300';
                                              else ratingBadge = 'bg-amber-900/10 text-amber-900 border-amber-900/25';

                                              return (
                                                <tr key={area.id} className="hover:bg-slate-50/50 transition-colors text-xs font-sans">
                                                  <td className="py-3 px-4 space-y-0.5">
                                                    <div className="font-bold text-slate-800">{area.nameEn}</div>
                                                    <div className="text-[10px] font-medium text-slate-400 italic font-sans">{area.nameId}</div>
                                                  </td>
                                                  <td className="py-3 px-4 text-center font-mono font-bold text-slate-700">
                                                    {area.evikaScore}%
                                                  </td>
                                                  <td className="py-3 px-4 text-center">
                                                    <span className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-bold font-mono border ${ratingBadge}`}>
                                                      {area.rating}
                                                    </span>
                                                  </td>
                                                  <td className="py-3 px-4 text-center font-mono text-slate-500">
                                                    {area.year || 'N/A'}
                                                  </td>
                                                  <td className="py-3 px-4 text-center">
                                                    <span className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[9.5px] font-mono font-bold text-slate-600">
                                                      {area.authority}
                                                    </span>
                                                  </td>
                                                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-700">
                                                    {area.areaHa.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                  </td>
                                                  <td className="py-3 px-4 text-slate-600 font-semibold text-[11px]">
                                                    {area.type}
                                                  </td>
                                                </tr>
                                              );
                                            })}
                                          </tbody>
                                        </table>
                                      </div>
                                    ) : (
                                      <div className="p-6 bg-white/60 border border-slate-200 rounded-xl text-center space-y-4">
                                        <div className="text-xs text-slate-500 font-medium max-w-lg mx-auto leading-relaxed font-sans">
                                          This region has no marine protected areas that have been formally designated and evaluated under the Ministry's EVIKA assessment program yet, or is currently undergoing evaluation. See notable evaluated Gold standard MPAs below:
                                        </div>
                                        <div className="overflow-x-auto rounded-xl border border-slate-150 bg-white max-w-4xl mx-auto text-left shadow-3xs">
                                          <table className="w-full text-left border-collapse">
                                            <thead>
                                              <tr className="bg-slate-50 border-b border-slate-200 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                                                <th className="py-2.5 px-4">Top Rated National MPAs</th>
                                                <th className="py-2.5 px-4 text-center">Region</th>
                                                <th className="py-2.5 px-4 text-center">Score</th>
                                                <th className="py-2.5 px-4 text-center">Rating</th>
                                                <th className="py-2.5 px-4 text-right">Area (Ha)</th>
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-150 text-xs">
                                              {evikaAreas.filter(a => a.rating === 'Gold').slice(0, 3).map((area) => (
                                                <tr key={area.id} className="hover:bg-slate-50/50 transition-colors">
                                                  <td className="py-2.5 px-4">
                                                    <div className="font-bold text-slate-800">{area.nameEn}</div>
                                                  </td>
                                                  <td className="py-2.5 px-4 text-center font-bold text-slate-600">
                                                    {provincesData.find(p => p.id === area.provinceId)?.name || 'National'}
                                                  </td>
                                                  <td className="py-2.5 px-4 text-center font-mono font-bold text-slate-700">
                                                    {area.evikaScore}%
                                                  </td>
                                                  <td className="py-2.5 px-4 text-center">
                                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold font-mono border bg-amber-100 text-amber-800 border-amber-300">
                                                      {area.rating}
                                                    </span>
                                                  </td>
                                                  <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700">
                                                    {area.areaHa.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                  </td>
                                                </tr>
                                              ))}
                                            </tbody>
                                          </table>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>
                          );
                        }

                        // Tourism planning fallback
                        const rawFlags = investmentFlagsStats[selectedProvince.id] || [];
                        const isGreen = [
                          'bali', 'bangka_belitung', 'central_java', 'yogyakarta', 'east_java',
                          'east_nusa_tenggara', 'jakarta', 'north_maluku', 'north_sulawesi',
                          'north_sumatera', 'riau_islands', 'southeast_sulawesi', 'southwest_papua',
                          'west_nusa_tenggara'
                        ].includes(selectedProvince.id);
                        return (
                          <div className="space-y-4 w-full">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-3">
                              <div>
                                <span className="text-[10.5px] font-mono font-bold uppercase text-sky-700 block tracking-wider">
                                  IIX Research Data
                                </span>
                                <h3 className="text-lg font-serif font-black text-sky-950 mt-0.5">
                                  Tourism Planning & Master Plans Profile — {selectedProvince.name}
                                </h3>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-[10.5px] font-bold font-mono border ${
                                  isGreen 
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                    : 'bg-rose-50 text-rose-700 border-rose-200'
                                }`}>
                                  Status: {isGreen ? 'Comprehensive Planning Active' : 'No Active Plans Logged'}
                                </span>
                              </div>
                            </div>

                            {rawFlags.length > 0 ? (
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {rawFlags.map((flag, idx) => (
                                  <div 
                                    key={idx} 
                                    className={`p-4 border rounded-2xl space-y-3 bg-white shadow-xxs transition-all duration-200 ${
                                      flag.label === 'DPR'
                                        ? 'border-indigo-100 hover:border-indigo-300'
                                        : flag.type === 'green' 
                                          ? 'border-emerald-100 hover:border-emerald-300' 
                                          : flag.type === 'yellow' 
                                            ? 'border-amber-100 hover:border-amber-300' 
                                            : 'border-rose-100 hover:border-rose-300'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span className={`text-[9.5px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                                          flag.label === 'DPR'
                                            ? 'bg-indigo-100 text-indigo-800'
                                            : flag.type === 'green' 
                                              ? 'bg-emerald-100 text-emerald-800' 
                                              : flag.type === 'yellow' 
                                                ? 'bg-amber-100 text-amber-800' 
                                                : 'bg-rose-100 text-rose-800'
                                        }`}>
                                          {flag.label}
                                        </span>
                                        <span className="text-xs font-serif font-black text-slate-800">{flag.location}</span>
                                      </div>
                                      <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                        flag.label === 'DPR'
                                          ? 'text-indigo-700 bg-indigo-50'
                                          : flag.type === 'green'
                                            ? 'text-emerald-700 bg-emerald-50'
                                            : flag.type === 'yellow'
                                              ? 'text-amber-700 bg-amber-50'
                                              : 'text-rose-700 bg-rose-50'
                                      }`}>
                                        {flag.label === 'DPR' || flag.type === 'green' ? 'Active Framework' : flag.type === 'yellow' ? 'Watchlist' : 'Risk Flag'}
                                      </span>
                                    </div>

                                    <div className="space-y-1 text-xs">
                                      <div className="flex justify-between items-baseline gap-2 py-0.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Framework</span>
                                        <span className="text-slate-800 font-bold text-right text-[11px]">{flag.policy}</span>
                                      </div>
                                      <div className="flex justify-between items-baseline gap-2 py-0.5 border-b border-slate-50">
                                        <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Current Status</span>
                                        <span className={`font-mono text-[10px] font-bold text-right ${
                                          flag.label === 'DPR'
                                            ? 'text-indigo-700'
                                            : flag.type === 'green' 
                                              ? 'text-emerald-700' 
                                              : 'text-amber-700'
                                        }`}>{flag.status}</span>
                                      </div>
                                    </div>

                                    <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                                      {flag.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="p-8 bg-slate-50/50 border border-slate-200 rounded-2xl text-center space-y-2">
                                <span className="text-sm font-serif font-bold text-slate-800 block">
                                  No Tourism Master Plans Logged
                                </span>
                                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                                  {selectedProvince.name} currently does not have any formal Integrated Tourism Master Plans (ITMP), Priority Destinations (DPP), Regenerative Tourism (DPR), or National Strategic Tourism Areas (KSPN) active or in the pipeline.
                                </p>
                              </div>
                            )}

                            {/* Elegant Footer Guide to Acronyms */}
                            <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span><strong>ITMP:</strong> Integrated Tourism Master Plan</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                <span><strong>DPP:</strong> Priority Tourism Destinations</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                <span><strong>DPR:</strong> Regenerative Tourism Destinations</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                <span><strong>KSPN:</strong> National Strategic Tourism Area</span>
                              </div>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <>
                        <div className="space-y-3">
                          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block tracking-wider">
                            {activeFramework === 'mfbei' ? 'Index Breakdown (4 Dimensions)' : 'Index Breakdown (3 Pillars)'}
                          </span>
                          <div className="space-y-2.5">
                            {activeFramework === 'mfbei' ? (
                              <>
                                {/* Policy */}
                                <div className="space-y-1">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-purple-600"></span> Policy
                                    </span>
                                    <span className="font-mono font-bold text-slate-900">{(selectedProvince.policy ?? 0).toFixed(3)}</span>
                                  </div>
                                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-purple-600 rounded-full" style={{ width: `${(selectedProvince.policy ?? 0) * 100}%` }}></div>
                                  </div>
                                </div>

                                {/* Ecology */}
                                <div className="space-y-1">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-emerald-600"></span> Ecology
                                    </span>
                                    <span className="font-mono font-bold text-slate-900">{(selectedProvince.ecology ?? 0).toFixed(3)}</span>
                                  </div>
                                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${(selectedProvince.ecology ?? 0) * 100}%` }}></div>
                                  </div>
                                </div>

                                {/* Economy */}
                                <div className="space-y-1">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-yellow-500"></span> Economy
                                    </span>
                                    <span className="font-mono font-bold text-slate-900">{(selectedProvince.economy ?? 0).toFixed(3)}</span>
                                  </div>
                                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${(selectedProvince.economy ?? 0) * 100}%` }}></div>
                                  </div>
                                </div>

                                {/* Social */}
                                <div className="space-y-1">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-indigo-600"></span> Social
                                    </span>
                                    <span className="font-mono font-bold text-slate-900">{(selectedProvince.social ?? 0).toFixed(3)}</span>
                                  </div>
                                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${(selectedProvince.social ?? 0) * 100}%` }}></div>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                {/* Economic Pillar */}
                                <div className="space-y-1 relative group">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700">
                                      Economic
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono font-bold text-slate-900">{(((selectedProvince as any).economic ?? 0) * 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="relative h-2.5 w-full bg-slate-100 rounded-full">
                                    <div 
                                      className="absolute top-0 left-0 h-full bg-yellow-500 rounded-full" 
                                      style={{ width: `${((selectedProvince as any).economic ?? 0) * 100}%` }}
                                    ></div>
                                    <div 
                                      className="absolute top-1/2 -translate-y-1/2 h-4 w-0.5 bg-slate-800 rounded-sm z-10" 
                                      style={{ left: "17.32%" }}
                                      title="National Average: 17.32"
                                    >
                                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[8px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xs">
                                        Nat\'l Avg: 17.32
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Environmental Pillar */}
                                <div className="space-y-1 relative group">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700">
                                      Environmental
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono font-bold text-slate-900">{(((selectedProvince as any).environmental ?? 0) * 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="relative h-2.5 w-full bg-slate-100 rounded-full">
                                    <div 
                                      className="absolute top-0 left-0 h-full bg-emerald-600 rounded-full" 
                                      style={{ width: `${((selectedProvince as any).environmental ?? 0) * 100}%` }}
                                    ></div>
                                    <div 
                                      className="absolute top-1/2 -translate-y-1/2 h-4 w-0.5 bg-slate-800 rounded-sm z-10" 
                                      style={{ left: "17.90%" }}
                                      title="National Average: 17.90"
                                    >
                                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[8px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xs">
                                        Nat\'l Avg: 17.90
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Social Pillar */}
                                <div className="space-y-1 relative group">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="font-semibold text-slate-700">
                                      Social
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono font-bold text-slate-900">{(((selectedProvince as any).social ?? 0) * 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="relative h-2.5 w-full bg-slate-100 rounded-full">
                                    <div 
                                      className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full" 
                                      style={{ width: `${((selectedProvince as any).social ?? 0) * 100}%` }}
                                    ></div>
                                    <div 
                                      className="absolute top-1/2 -translate-y-1/2 h-4 w-0.5 bg-slate-800 rounded-sm z-10" 
                                      style={{ left: "48.66%" }}
                                      title="National Average: 48.66"
                                    >
                                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[8px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xs">
                                        Nat\'l Avg: 48.66
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Legend indicator */}
                                <div className="pt-1 flex items-center gap-1.5 text-[8.5px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                                  <span className="inline-block w-0.5 h-2.5 bg-slate-600"></span>
                                  <span>Vertical indicator lines represent the National Average</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Column 2: Composite Index Avg */}
                  {activeFramework !== 'policy' && (
                    <div className="space-y-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between min-h-[196px]">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block tracking-wider">
                          {activeFramework === 'mfbei' ? 'Composite Index Avg' : 'Blue Economy Index'}
                        </span>
                        {activeFramework === 'ibei' ? (
                          <div className="mt-4 text-center py-2">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {selectedProvince.name} Score
                            </span>
                            <div className="text-4xl font-serif font-black text-sky-950 mt-1">
                              {((selectedProvince.composite ?? 0) * 100).toFixed(2)}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 font-semibold mt-1">
                              out of 100.00 max
                            </div>
                            <div className="mt-3">
                              <div className={`px-2.5 py-1 rounded-lg text-center text-[10px] font-mono font-extrabold uppercase tracking-wider leading-normal inline-block ${
                                ibeiPerformanceLabels[selectedProvince.id]?.bgClass || 'bg-slate-100 text-slate-800 border border-slate-200'
                              }`}>
                                {ibeiPerformanceLabels[selectedProvince.id]?.label || 'Balanced Performance'}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-4 text-center py-2">
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {selectedProvince.name} Score
                            </span>
                            <div className="text-4xl font-serif font-black text-sky-950 mt-1">
                              {selectedProvince.composite?.toFixed(3)}
                            </div>
                            <div className="text-[10px] font-mono text-slate-400 font-semibold mt-1">
                              out of 1.000 max
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {activeFramework === 'ibei' ? (
                        <div className="text-[9px] font-mono text-slate-400 font-bold text-center uppercase tracking-wider border-t border-slate-100/80 pt-2">
                          IBEI Performance Categorization
                        </div>
                      ) : (
                        <div className={`px-3 py-2 rounded-xl text-center text-xs font-mono font-black uppercase tracking-wider ${getScoreBgClass(selectedProvince.composite || 0)}`}>
                          Rating: {selectedProvince.composite && selectedProvince.composite >= 0.81 ? 'Excellent' : selectedProvince.composite && selectedProvince.composite >= 0.61 ? 'High' : selectedProvince.composite && selectedProvince.composite >= 0.41 ? 'Medium' : 'Needs Aid'}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Column 3: Comparison vs. National Average */}
                  {activeFramework !== 'policy' && (
                    <div className="space-y-2 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between min-h-[196px]">
                      {activeFramework === 'ibei' ? (
                        <>
                          <div>
                            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block tracking-wider">
                              Performance Profile Description
                            </span>
                            <div className="mt-3 bg-white border border-slate-150 p-4 rounded-xl shadow-xxs">
                              <p className="text-[11px] text-slate-600 leading-relaxed font-sans text-center">
                                {ibeiPerformanceDescriptions[ibeiPerformanceLabels[selectedProvince.id]?.label] || 
                                 ibeiPerformanceDescriptions['Balanced Performance']}
                              </p>
                            </div>
                          </div>
                          <div className="text-[9px] font-mono text-slate-400 font-bold text-center uppercase tracking-wider border-t border-slate-100/80 pt-2">
                            Actionable Policy Guidance
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block tracking-wider">
                            Comparison vs. National Avg
                          </span>
                          <div className="h-36 w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                              <RadarChart cx="50%" cy="50%" outerRadius="62%" data={radarData}>
                                <PolarGrid stroke="#cbd5e1" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 8.5, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 1.0]} tick={false} />
                                <Radar 
                                  name={selectedProvince.name} 
                                  dataKey={selectedProvince.name} 
                                  stroke="#0284c7" 
                                  fill="#0284c7" 
                                  fillOpacity={0.3} 
                                />
                                <Radar 
                                  name="National Avg" 
                                  dataKey="National Avg" 
                                  stroke="#94a3b8" 
                                  fill="#94a3b8" 
                                  fillOpacity={0.15} 
                                />
                                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '10px' }} />
                              </RadarChart>
                            </ResponsiveContainer>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="pt-6 border-t border-slate-100 text-center py-8 text-slate-400 font-medium text-xs italic">
                  Select a province on the map to see index breakdowns, composite average, and national comparisons.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Profile Inspector Panel (4 Cols) */}
        <div className="xl:col-span-4 h-full">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xxs space-y-6 h-full sticky top-26">
            
            <AnimatePresence mode="wait">
              {selectedProvince ? (
                <motion.div
                  key={selectedProvince.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Header Title & Island Group */}
                  <div className="border-b border-slate-100 pb-3 space-y-1 relative">
                    <h3 className="text-2xl font-serif font-black text-sky-950 leading-tight">
                      {selectedProvince.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 font-sans uppercase tracking-wider">
                      {selectedProvince.island} Region
                    </p>
                  </div>



                  {/* Blue Finance Header */}
                  {lpmukpProvinceStats[selectedProvince.id] && (
                    <div className="pt-4 border-t border-slate-100">
                      <h4 className="text-xs font-mono font-extrabold uppercase tracking-widest text-sky-950 mb-2">
                        Blue Finance
                      </h4>
                    </div>
                  )}

                  {/* Government Loan: LPMUKP Business Capital */}
                  {lpmukpProvinceStats[selectedProvince.id] && (() => {
                    const totalLpmukpSum = Object.values(lpmukpProvinceStats).reduce((sum, item) => sum + item.totalDisbursement, 0);
                    const provinceDisbursement = lpmukpProvinceStats[selectedProvince.id].totalDisbursement;
                    const shareOfTotal = totalLpmukpSum > 0 ? (provinceDisbursement / totalLpmukpSum) * 100 : 0;
                    return (
                      <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-3">
                        <div className="space-y-1.5">
                          <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-emerald-850 bg-emerald-50 border border-emerald-150 px-2 py-0.5 rounded inline-block">
                            GOVERNMENT LOAN
                          </span>
                          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                            <Coins className="h-4 w-4 text-emerald-600 shrink-0" />
                            LPMUKP Business Capital
                          </h4>
                        </div>

                        <div className="grid grid-cols-3 gap-2.5 pt-1">
                          {/* Disbursement Card */}
                          <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1 shadow-sm flex flex-col justify-between min-h-[64px]">
                            <span className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Value (IDR Millions)
                            </span>
                            <span className="font-mono font-bold text-slate-800 text-[11px] block leading-tight">
                              {provinceDisbursement > 0 
                                ? `IDR ${Math.round(provinceDisbursement / 1000000).toLocaleString('id-ID')}`
                                : 'No allocation'}
                            </span>
                          </div>

                          {/* Funding Trend Card */}
                          <div className={`p-3 border rounded-xl space-y-1 shadow-sm flex flex-col justify-between min-h-[64px] ${
                            lpmukpProvinceStats[selectedProvince.id].change2024 === 'increase'
                              ? 'bg-emerald-50/30 border-emerald-100 text-emerald-950'
                              : lpmukpProvinceStats[selectedProvince.id].change2024 === 'decrease'
                                ? 'bg-rose-50/30 border-rose-100 text-rose-950'
                                : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}>
                            <span className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Funding Trend
                            </span>
                            <div className="flex items-center gap-0.5">
                              {lpmukpProvinceStats[selectedProvince.id].change2024 === 'increase' ? (
                                <>
                                  <TrendingUp className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                                  <span className="font-sans font-bold text-[9.5px]">Increase</span>
                                </>
                              ) : lpmukpProvinceStats[selectedProvince.id].change2024 === 'decrease' ? (
                                <>
                                  <TrendingDown className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                                  <span className="font-sans font-bold text-[9.5px]">Decrease</span>
                                </>
                              ) : (
                                <>
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                                  <span className="font-sans font-bold text-[9.5px] text-slate-500">No Change</span>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Share of Total Card */}
                          <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1 shadow-sm flex flex-col justify-between min-h-[64px]">
                            <span className="text-[8.5px] font-mono font-bold text-slate-400 uppercase tracking-wider block leading-tight">
                              Share of Total
                            </span>
                            <span className="font-mono font-bold text-slate-800 text-[11px] block leading-tight">
                              {provinceDisbursement > 0
                                ? `${shareOfTotal.toFixed(2)}%`
                                : '0.00%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Flags for Investment Insights */}
                  {selectedProvince && (() => {
                    const flags = getCombinedFlags(investmentFlagsStats[selectedProvince.id] || [], selectedProvince.id)
                      .filter(flag => {
                        if (activeFramework === 'policy') {
                          return flag.label !== 'Tourism Planning' && !['ITMP', 'DPP', 'KSPN', 'DPR'].includes(flag.label);
                        }
                        return true;
                      });
                    if (flags.length === 0) return null;
                    return (
                      <div className="pt-4 border-t border-slate-100 space-y-3">
                        <h4 className="text-xs font-mono font-extrabold uppercase tracking-widest text-sky-950">
                          Flags for Investment Insights
                        </h4>
                        <div className="space-y-3">
                          {flags.map((flag, idx) => (
                            <div 
                              key={idx} 
                              className={`p-3.5 border rounded-2xl space-y-2.5 shadow-sm transition-all duration-200 ${
                                flag.label === 'DPR'
                                  ? 'bg-indigo-50/40 border-indigo-200'
                                  : flag.type === 'green' 
                                    ? 'bg-emerald-50/40 border-emerald-200' 
                                    : flag.type === 'yellow' 
                                      ? 'bg-amber-50/40 border-amber-200' 
                                      : 'bg-rose-50/40 border-rose-200'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                  <Flag className={`h-4 w-4 shrink-0 ${
                                    flag.label === 'DPR'
                                      ? 'text-indigo-600'
                                      : flag.type === 'green' 
                                        ? 'text-emerald-600' 
                                        : flag.type === 'yellow' 
                                          ? 'text-amber-600' 
                                          : 'text-rose-600'
                                  }`} />
                                  <span className={`text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                    flag.label === 'DPR'
                                      ? 'bg-indigo-100 text-indigo-900 border border-indigo-200'
                                      : flag.type === 'green' 
                                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-200' 
                                        : flag.type === 'yellow' 
                                          ? 'bg-amber-100 text-amber-900 border border-amber-200' 
                                          : 'bg-rose-100 text-rose-900 border border-rose-200'
                                  }`}>
                                    {flag.label}
                                  </span>
                                </div>
                                <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                  flag.label === 'DPR'
                                    ? 'text-indigo-700 bg-indigo-50'
                                    : flag.type === 'green'
                                      ? 'text-emerald-700 bg-emerald-50'
                                      : flag.type === 'yellow'
                                        ? 'text-amber-700 bg-amber-50'
                                        : 'text-rose-700 bg-rose-50'
                                }`}>
                                  {flag.type === 'yellow' ? 'Watch' : (flag.label === 'DPR' || flag.type === 'green') ? 'Active' : 'Risk'}
                                </span>
                              </div>

                              <div className="space-y-1.5 text-xs text-slate-700 font-medium">
                                <div className="grid grid-cols-3 gap-1 py-0.5 border-b border-dashed border-slate-200/60">
                                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Location</span>
                                  <span className="col-span-2 text-slate-800 font-semibold">{flag.location}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-1 py-0.5 border-b border-dashed border-slate-200/60">
                                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Policy</span>
                                  <span className="col-span-2 text-slate-800 leading-normal">{flag.policy}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-1 py-0.5 border-b border-dashed border-slate-200/60">
                                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Status</span>
                                  <span className={`col-span-2 font-mono text-[10px] font-bold leading-normal ${
                                    flag.label === 'DPR'
                                      ? 'text-indigo-700'
                                      : flag.type === 'green' 
                                        ? 'text-emerald-700' 
                                        : 'text-amber-700'
                                  }`}>{flag.status}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}





                </motion.div>
              ) : (
                <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-4">
                  <Map className="h-12 w-12 text-slate-300 animate-pulse" />
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-slate-800">No Province Highlighted</h4>
                    <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-sans">
                      Select any node on the Indonesia map to inspect its unique dimension profile and comparative radar stats.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Subdimension Categories Explorer */}
      <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xxs space-y-6">
        <div className="space-y-1.5 border-b border-slate-100 pb-4">
          <span className="text-[10px] font-mono font-bold text-sky-700 uppercase tracking-wider block">
            INDICATOR BLUEPRINT & CRITERIA
          </span>
          <h3 className="text-2xl font-serif font-black text-sky-950">
            Subdimension Category Explorer
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-2xl">
            Explore the foundational indicators, parameters, and official data sources used to construct the Marine and Fisheries Blue Economy Index. Select a dimension and a subdimension below to inspect the methodology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Dimension and Subdimension list (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Dimension Selection for Subdimensions */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                1. Select Dimension
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(activeFramework === 'policy'
                  ? (['coastal_village', 'fisheries', 'aquaculture', 'tourism', 'conservation'] as const)
                  : activeFramework === 'mfbei'
                  ? (['policy', 'ecology', 'economy', 'social'] as const)
                  : (['economic', 'environmental', 'social'] as const)
                ).map((dimKey) => {
                  const isActive = activeSubdimCategory === dimKey;
                  return (
                    <button
                      key={dimKey}
                      onClick={() => {
                        setActiveSubdimCategory(dimKey);
                        // Default to the first subdimension of the newly selected dimension
                        const data = activeFramework === 'policy'
                          ? policySubdimensionsData
                          : activeFramework === 'mfbei'
                          ? subdimensionsData
                          : ibeiSubdimensionsData;
                        const firstSubdim = (data as any)[dimKey]?.[0];
                        if (firstSubdim) {
                          setSelectedSubdimId(firstSubdim.id);
                        }
                      }}
                      className={`px-3 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all text-center cursor-pointer ${
                        isActive
                          ? 'bg-sky-950 text-white border-sky-950 shadow-xxs font-extrabold'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {dimKey === 'policy' && 'Policy'}
                      {dimKey === 'ecology' && 'Ecology'}
                      {dimKey === 'economy' && 'Economy'}
                      {dimKey === 'economic' && 'Economic'}
                      {dimKey === 'environmental' && 'Environmental'}
                      {dimKey === 'social' && 'Social'}
                      {dimKey === 'tourism' && 'Tourism'}
                      {dimKey === 'fisheries' && 'Fisheries'}
                      {dimKey === 'aquaculture' && 'Aquaculture'}
                      {dimKey === 'conservation' && 'Conservation'}
                      {dimKey === 'coastal_village' && 'Coastal Village'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subdimensions of Selected Dimension */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                2. Choose Subdimension
              </span>
              <div className="space-y-2">
                {((activeFramework === 'policy' ? policySubdimensionsData : activeFramework === 'mfbei' ? subdimensionsData : ibeiSubdimensionsData) as any)[activeSubdimCategory]?.map((subdim: any) => {
                  const isActive = selectedSubdimId === subdim.id;
                  return (
                    <button
                      key={subdim.id}
                      onClick={() => setSelectedSubdimId(subdim.id)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between transition-all group cursor-pointer ${
                        isActive
                          ? 'bg-sky-50 border-sky-200 shadow-xxs'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`text-xs font-bold font-sans transition-colors ${
                        isActive ? 'text-sky-900' : 'text-slate-700 group-hover:text-slate-900'
                      }`}>
                        {subdim.name}
                      </span>
                      <ChevronRight className={`h-4 w-4 transition-transform ${
                        isActive ? 'text-sky-700 translate-x-1' : 'text-slate-400 group-hover:text-slate-500'
                      }`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Information Display Box (7 cols) */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              {currentSubdimension ? (
                <motion.div
                  key={currentSubdimension.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6 md:p-8 space-y-6"
                >
                  {/* Badge & Subdimension Name */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-mono font-extrabold uppercase bg-sky-100 text-sky-850 px-2 py-0.5 rounded border border-sky-200">
                        {activeSubdimCategory === 'economic' ? 'Economic' :
                         activeSubdimCategory === 'environmental' ? 'Environmental' :
                         activeSubdimCategory === 'policy' ? 'Policy' :
                         activeSubdimCategory === 'ecology' ? 'Ecology' :
                         activeSubdimCategory === 'economy' ? 'Economy' :
                         activeSubdimCategory === 'social' ? 'Social' :
                         activeSubdimCategory} Pillar
                      </span>
                    </div>
                    <h4 className="text-xl font-serif font-black text-sky-950">
                      {currentSubdimension.name}
                    </h4>
                  </div>

                  {/* Question Answered (if present) */}
                  {currentSubdimension.question && (
                    <div className="bg-sky-100/70 border border-sky-200 rounded-xl p-3.5 text-xs text-sky-950 flex items-start gap-2.5">
                      <HelpCircle className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-mono text-[9.5px] uppercase tracking-wider text-sky-800 block font-extrabold mb-0.5">
                          Key Question Answered
                        </span>
                        <p className="text-slate-850 font-medium leading-relaxed font-sans">
                          "{currentSubdimension.question}"
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Information Details block */}
                  <div className="space-y-2">
                    <h5 className="text-[10px] font-mono font-extrabold text-sky-850 uppercase tracking-wider flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-sky-700" /> SUBDIMENSION INFORMATION
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                      {currentSubdimension.info}
                    </p>
                  </div>

                  {/* Coastal Village Metrics methodology card inside subdimension details when coastal village subdimension is active */}
                  {(currentSubdimension.id.startsWith("coastal_village") || activeSubdimCategory === "coastal_village") && (
                    <div className="space-y-4 bg-white p-5 rounded-2xl border border-sky-200/80 shadow-3xs">
                      <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
                        <Building className="h-4.5 w-4.5 text-sky-700 shrink-0" />
                        <h4 className="text-base font-serif font-extrabold text-slate-800">
                          Coastal Village Metrics ({villageSector.charAt(0).toUpperCase() + villageSector.slice(1)} Sector)
                        </h4>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        Village data is drawn from the Territory tab of the Indonesia Blue Economy Index (reference year 2025) and joined to provinces by identifier. Three derived measures are computed per province across valid coastal data.
                      </p>

                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        <strong className="text-slate-900 font-semibold">{villageSector.charAt(0).toUpperCase() + villageSector.slice(1)} village share</strong> — the proportion of a province&apos;s coastal villages engaged in {villageSector}: coastal {villageSector} villages ÷ coastal villages × 100. Measures how sector-oriented a coastline is, not sector output or value. Provinces with no recorded coastal villages render as &quot;n/a&quot; and are excluded from all rankings, tertiles, and medians.
                      </p>

                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        <strong className="text-slate-900 font-semibold">Scale tier</strong> — tertiles of the absolute count of coastal {villageSector} villages: High volume, Moderate volume, or Low volume. Current computed cut points: <code className="font-mono font-bold text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200">≤{villageDataSummary.t1Cut} / {villageDataSummary.t1Cut + 1}–{villageDataSummary.t2Cut} / ≥{villageDataSummary.t2Cut + 1}</code>, calculated across <code className="font-mono font-bold text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200">{villageDataSummary.N}</code> provinces with valid data. Recomputed whenever the Territory dataset changes.
                      </p>

                      <div className="space-y-2">
                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          <strong className="text-slate-900 font-semibold">Quadrant</strong> — share and scale are crossed, splitting share at the median (<code className="font-mono font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">{villageDataSummary.medianShare.toFixed(1)}%</code>):
                        </p>

                        <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700 font-sans">
                          <li>
                            <em className="font-semibold text-slate-900">Established {villageSector} coast</em> — high share, high volume
                          </li>
                          <li>
                            <em className="font-semibold text-slate-900">Concentrated / small coastline</em> — high share, low volume
                          </li>
                          <li>
                            <em className="font-semibold text-slate-900">Large coastline, low {villageSector} penetration</em> — low share, high volume
                          </li>
                          <li>
                            <em className="font-semibold text-slate-900">Minimal {villageSector} activity</em> — low share, low volume
                          </li>
                        </ul>
                      </div>

                      <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                        <strong className="font-bold uppercase tracking-wider block text-[10px] text-amber-950 mb-0.5">Non-Exclusivity Caveat</strong>
                        The three sectors (Fisheries, Aquaculture, Tourism) are NOT mutually exclusive. A single coastal village can participate in multiple sectors simultaneously, so total shares across sectors sum above 100%. Sector shares are presented independently and are not normalized as a composition.
                      </div>
                    </div>
                  )}

                  {/* Scoring Criteria & Flag Rules */}
                  {currentSubdimension.flagRule && (
                    <div className="space-y-3 bg-white p-4 rounded-xl border border-sky-200/80 shadow-3xs">
                      <h5 className="text-[10px] font-mono font-extrabold text-sky-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Target className="h-3.5 w-3.5 text-sky-700" /> SCORING CRITERIA & FLAG RULES
                      </h5>
                      <div className="space-y-2">
                        {currentSubdimension.flagRule.rules.map((r, idx) => (
                          <div key={idx} className={`p-3 rounded-lg border text-xs space-y-1 ${
                            r.tier === "green" ? "bg-emerald-50/70 border-emerald-200" :
                            r.tier === "yellow" ? "bg-amber-50/70 border-amber-200" : "bg-rose-50/70 border-rose-200"
                          }`}>
                            <span className={`font-mono text-[10px] font-bold uppercase tracking-wider block ${
                              r.tier === "green" ? "text-emerald-800" : r.tier === "yellow" ? "text-amber-800" : "text-rose-800"
                            }`}>
                              {r.name}
                            </span>
                            <p className="text-slate-700 font-medium leading-relaxed">{r.desc}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[10.5px] text-slate-500 italic font-sans border-t border-slate-100 pt-2 mt-2">
                        <strong>Rule logic:</strong> {currentSubdimension.flagRule.note}
                      </p>
                    </div>
                  )}

                  {/* Conservation EVIKA Tiers */}
                  {currentSubdimension.tiers && (
                    <div className="space-y-3 bg-white p-4 rounded-xl border border-sky-200/80 shadow-3xs">
                      <h5 className="text-[10px] font-mono font-extrabold text-purple-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-purple-700" /> EVIKA MANAGEMENT TIER DEFINITIONS
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {currentSubdimension.tiers.map((t, idx) => (
                          <div key={idx} className={`p-3 rounded-xl border text-xs space-y-1 ${t.color}`}>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider block">{t.name}</span>
                            <span className="text-[10px] font-bold block">{t.criteria}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Under Development State */}
                  {currentSubdimension.status === "under_development" && (
                    <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 font-medium flex items-center gap-3">
                      <Clock className="h-5 w-5 text-amber-600 shrink-0" />
                      <div>
                        <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-amber-800 block">
                          SCORING CRITERIA STATUS
                        </span>
                        <p className="text-amber-900 font-semibold mt-0.5">
                          Under development — scoring criteria and methodology parameters are currently being finalized.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Parameters & Source Data table inside display box */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] font-mono font-extrabold text-sky-850 uppercase tracking-wider">
                      CONSTITUENT PARAMETERS & SOURCES
                    </h5>
                    <div className="divide-y divide-sky-100 border-t border-b border-sky-100">
                      {currentSubdimension.parameters.map((param, index) => (
                        <div key={index} className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-slate-850 leading-snug">
                              {param.name}
                            </span>
                          </div>
                          {param.sourceUrl ? (
                            <a
                              href={param.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-semibold text-sky-700 hover:text-sky-900 bg-sky-100/70 border border-sky-200/50 hover:border-sky-300 px-2.5 py-1 rounded flex items-center gap-1 transition-all"
                            >
                              {param.source}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200/60 px-2.5 py-1 rounded">
                              {param.source}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-sky-50/20 border border-sky-100/50 rounded-2xl p-8 text-center flex flex-col justify-center items-center h-48 space-y-2">
                  <Info className="h-8 w-8 text-sky-300" />
                  <span className="text-xs font-bold text-slate-400">Select a subdimension to inspect details</span>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>





      {/* Official Scientific Citation Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 border-4 border-slate-950 space-y-6 shadow-sm">
        <div className="space-y-4">
          <h4 className="font-serif font-bold text-lg md:text-xl text-white flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-sky-400 shrink-0" />
            Scientific Methodology and Citations
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-3xl">
            These interactive maps were developed using source data from original research conducted by the Ministry of National Development Planning and the Sustainable Futures Report. Both indices utilize a robust assessment matrix covering Indonesian provinces to provide a holistic view of the structures, ecosystems, and socioeconomic conditions of Indonesia's blue economy.
          </p>
        </div>

        {/* Citation text box */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl divide-y divide-slate-800/60">
          {/* Citation 1 */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 py-4 first:pt-0 last:pb-0">
            <div className="space-y-1.5 text-slate-300 font-mono text-[11px] leading-relaxed max-w-2xl">
              <p className="font-normal text-slate-350 select-all">
                Trenggono, S. W., Meilano, I., Latief, H., Simamora, D. C., Sabina, A., Arthatiani, F. Y., & Radiarta, I. N. (2025). Developing a marine and fisheries blue economy index for Indonesia: A comprehensive assessment framework. <em>Sustainable Futures</em>, 10, 101440.
              </p>
            </div>
            
            <div className="flex flex-row gap-2 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => handleCopyText('citation1', 'Trenggono, S. W., Meilano, I., Latief, H., Simamora, D. C., Sabina, A., Arthatiani, F. Y., & Radiarta, I. N. (2025). Developing a marine and fisheries blue economy index for Indonesia: A comprehensive assessment framework. Sustainable Futures, 10, 101440.')}
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 transition-colors cursor-pointer flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                {copiedId === 'citation1' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Citation
                  </>
                )}
              </button>
              <a
                href="https://doi.org/10.1016/j.sftr.2025.101440"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 transition-colors flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                ScienceDirect <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Citation 2 */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 py-4 first:pt-0 last:pb-0">
            <div className="space-y-1.5 text-slate-300 font-mono text-[11px] leading-relaxed max-w-2xl">
              <p className="font-normal text-slate-350 select-all">
                Ministry of Maritime Affairs and Fisheries of the Republic of Indonesia. (2026). Coastal Village Potential and Fisheries dynamic statistics database. Retrieved from <span className="text-sky-400">portaldata.kkp.go.id</span>.
              </p>
            </div>
            
            <div className="flex flex-row gap-2 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => handleCopyText('citation2', 'Ministry of Maritime Affairs and Fisheries of the Republic of Indonesia. (2026). Coastal Village Potential and Fisheries dynamic statistics database. Retrieved from portaldata.kkp.go.id.')}
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 transition-colors cursor-pointer flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                {copiedId === 'citation2' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Citation
                  </>
                )}
              </button>
              <a
                href="https://portaldata.kkp.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 transition-colors flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                KKP Portal Data <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Citation 3 */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 py-4 first:pt-0 last:pb-0">
            <div className="space-y-1.5 text-slate-300 font-mono text-[11px] leading-relaxed max-w-2xl">
              <p className="font-normal text-slate-350 select-all">
                Ministry of National Development Planning (Bappenas). (2025). <em>Report Indonesia Blue Economy Index (IBEI) Revisi (Desember 2025)</em>. Retrieved from <span className="text-sky-400">perpustakaan.bappenas.go.id</span>.
              </p>
            </div>
            
            <div className="flex flex-row gap-2 shrink-0 w-full lg:w-auto">
              <button
                onClick={() => handleCopyText('citation3', 'Ministry of National Development Planning (Bappenas). (2025). Report Indonesia Blue Economy Index (IBEI) Revisi (Desember 2025). Retrieved from perpustakaan.bappenas.go.id.')}
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 transition-colors cursor-pointer flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                {copiedId === 'citation3' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy Citation
                  </>
                )}
              </button>
              <a
                href="https://perpustakaan.bappenas.go.id/e-library/file_upload/koleksi/dokumenbappenas/konten/Dokumen%202026/Report%20IBEI%20REVISI%20(DESEMBER%202025).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 lg:flex-none text-[10px] font-bold uppercase tracking-wider rounded-xl bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 transition-colors flex items-center justify-center gap-1.5 min-w-[120px]"
              >
                Bappenas PDF <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
