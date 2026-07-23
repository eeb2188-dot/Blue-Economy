export type TabType = 'landing' | 'blueprint' | 'insights' | 'indonesia-index' | 'financing' | 'barriers' | 'methodology' | 'about';

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  citations: string[];
  date: string;
  author: string;
  readTime: string;
}

export interface SectorDetails {
  id: string;
  blueEconomySector?: 'aquaculture' | 'fisheries' | 'ecotourism' | 'aquaculture_and_fisheries';
  name: string;
  description: string;
  roleOfWomen: string;
  womenLedPercentage: number;
  financingNeeds: string;
  currentAccess: string;
  arisanVsFormal: string;
  structuralBarriers: {
    legal: string;
    social: string;
    logistical: string;
    institutionalMacro: string;
    digitalFinancialInfrastructure: string;
  };
  adaptationPathways: string[];
  growthPotential: string;
  
  // Landscape parameters
  definition: string;
  locations: string;
  valueChain: string;
  womenLaborEngagement: string;
  
  // Financial parameters
  registeredVsUnregisteredMSMEs: string;
  estimatedAnnualMarketValue: string;
  commonUpgradesNeeds: string;
  howUpgradesAfforded: string;
  
  // Climate risk parameters
  climateRisksNew: {
    types: string;
    currentCapacity: string;
  };
  
  // Catalytic metrics
  monetizableImpactMetrics: string;
  
  // Custom Small-scale fisheries fields
  smallScaleMarketShare?: string;
  keyGovernmentPolicies?: string;
  keyGovernmentTitles?: string;
}

export interface RiskFactor {
  id: string;
  name: string;
  type: 'physical' | 'transition';
  threatLevel: 'High' | 'Medium' | 'Low';
  description: string;
  impactOnValueChain: string;
  mitigationStrategy: string;
}

export interface ScoringInput {
  enterpriseName: string;
  sector: string;
  region: string;
  // Category 1: Gender Inclusion & Empowerment (0-10)
  genderLeadership: number; // 0 to 10
  womenEmployment: number; // 0 to 10
  genderWageEquity: number; // 0 to 10
  genderTrainingAccess: number; // 0 to 10

  // Category 2: Climate Vulnerability & Resilience (0-10)
  physicalRiskExposure: number; // 0 to 10 (higher is lower vulnerability / better managed)
  supplyChainRedundancy: number; // 0 to 10
  adaptationMeasures: number; // 0 to 10
  ecoCertification: number; // 0 to 10

  // Category 3: Financial Viability & Access (0-10)
  historicalRevenueTrend: number; // 0 to 10
  capitalRequirementRatio: number; // 0 to 10
  collateralAlternativeStatus: number; // 0 to 10
  repaymentRecord: number; // 0 to 10

  // Category 4: Operational & Social Alignment (0-10)
  localCommunityImpact: number; // 0 to 10
  operationalScaleStability: number; // 0 to 10
  logisticalChainSecurity: number; // 0 to 10
  orangeSealAlignment: number; // 0 to 10
}
