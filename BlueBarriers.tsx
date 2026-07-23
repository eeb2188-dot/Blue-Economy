import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle, 
  TrendingUp, 
  Search, 
  Filter, 
  BookOpen, 
  MapPin, 
  UserCheck, 
  FileText, 
  Layers, 
  ChevronRight, 
  ArrowRight,
  Info,
  AlertTriangle,
  Lightbulb,
  X,
  Compass,
  ArrowUpRight
} from 'lucide-react';

interface BarrierItem {
  id: string;
  name: string;
  type: string;
  category: 'Institutional & Policy' | 'Environmental & Climate' | 'Financial & Capital' | 'Infrastructure & Logistics' | 'Social & Human Capital';
  description: string;
  affectsFisheries: boolean;
  affectsAquaculture: boolean;
  affectsTourism: boolean;
  commonSolution: string;
  barriersToSolution: string;
  solutionsToBarriers: string;
  insightsForIIX: string;
}

function parseInsights(insightsStr: string): string[] {
  if (!insightsStr) return [];
  const parts = insightsStr.split(/\s*(?=\d+[\)\.])/);
  return parts.map(p => p.trim()).filter(Boolean);
}

const orangePhases = [
  {
    bg: 'bg-orange-50/80 hover:bg-orange-50/95 border-orange-100/90',
    text: 'text-orange-950',
    iconColor: 'text-orange-600',
    badge: 'bg-orange-100/85 text-orange-900 border-orange-200/50',
    accentLine: 'border-l-4 border-l-orange-500'
  },
  {
    bg: 'bg-amber-50/90 hover:bg-amber-50/95 border-amber-100/90',
    text: 'text-amber-950',
    iconColor: 'text-amber-700',
    badge: 'bg-amber-100/90 text-amber-900 border-amber-200/50',
    accentLine: 'border-l-4 border-l-amber-500'
  },
  {
    bg: 'bg-orange-100/20 hover:bg-orange-100/30 border-orange-200/50',
    text: 'text-orange-900',
    iconColor: 'text-orange-600',
    badge: 'bg-orange-200/40 text-orange-850 border-orange-200/30',
    accentLine: 'border-l-4 border-l-orange-400'
  },
  {
    bg: 'bg-amber-100/20 hover:bg-amber-100/30 border-amber-200/50',
    text: 'text-amber-900',
    iconColor: 'text-amber-600',
    badge: 'bg-amber-200/30 text-amber-850 border-amber-200/30',
    accentLine: 'border-l-4 border-l-amber-400'
  }
];

export default function BlueBarriers() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Institutional & Policy' | 'Environmental & Climate' | 'Financial & Capital' | 'Infrastructure & Logistics' | 'Social & Human Capital'>('all');
  const [selectedSector, setSelectedSector] = useState<'all' | 'fisheries' | 'aquaculture' | 'tourism'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBarrierId, setSelectedBarrierId] = useState<string>('b1');

  const barriers: BarrierItem[] = [
    {
      id: 'b1',
      name: 'Fragmented ocean governance across national/provincial/municipal levels',
      type: 'Institutional / Policy',
      category: 'Institutional & Policy',
      description: 'Ocean and coastal jurisdiction is split between central government (beyond 12 nautical miles), provincial government (0-12 nm) and municipal authorities (coastal management/planning), with at least 10+ ministries/agencies holding overlapping ocean-related mandates (MMAF, KLHK, Transportation, Energy, Tourism, BAPPENAS, etc.), complicating coordinated policy and investment.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Single-window / inter-ministerial coordination mechanisms.',
      barriersToSolution: 'Institutional inertia and turf/budget competition between ministries and levels of government; inconsistent implementation of post-2014 decentralization and the 2020 Omnibus Law changes; limited local government capacity to absorb new authority; zoning/spatial plans.',
      solutionsToBarriers: 'Dedicated coordinating body engagement (Coordinating Ministry for Maritime Affairs and Investment) for cross-cutting approvals; standardized blue-economy investment criteria/taxonomy to reduce ambiguity across agencies; development of a marine and coastal cadastre to clarify property rights.',
      insightsForIIX: '1) Map which ministry/provincial authority governs a given investee\'s location and activity early in due diligence. 2) Where IIX engages BAPPENAS/GR contacts, advocate for a clearer blue-finance taxonomy to reduce ambiguity for future finance vehicles.'
    },
    {
      id: 'b2',
      name: 'Land-based & marine plastic pollution',
      type: 'Environmental',
      category: 'Environmental & Climate',
      description: 'There is an estimated average of 13,000 pieces of plastic waste per square kilometer of Indonesian waters, much of which originates from land-based and river activity, yet degrades coral reefs, fisheries habitat and tourism destination appeal.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Integrated coastal & watershed management.',
      barriersToSolution: 'Limited local waste infrastructure investment; low public awareness and slow behavior change.',
      solutionsToBarriers: 'Investment in coastal and small-island waste facilities (a funded use-of-proceeds category under Indonesia\'s own Blue Samurai Bond); public awareness campaigns; extended producer responsibility (EPR) policies.',
      insightsForIIX: '1) Screen MSMEs for watershed/river-mouth proximity, as pollution exposure is a destination-level risk factor for tourism investees and a supply-chain quality risk for fisheries/aquaculture investees. 2) Some circular-economy/waste-management enterprises are adjacent to the blue economy and could be flagged as "blue".'
    },
    {
      id: 'b3',
      name: 'Low R&D / innovation investment constraining emerging blue sectors',
      type: 'Financial / Institutional',
      category: 'Financial & Capital',
      description: 'Indonesia\'s R&D spend is roughly 0.25% of GDP, far below what\'s needed to develop higher-value emerging ocean sectors (marine biotechnology, offshore renewable energy, blue carbon science). Most partnership value-add remains concentrated (83%) in traditional models.',
      affectsFisheries: false,
      affectsAquaculture: false,
      affectsTourism: false,
      commonSolution: 'Public-private R&D co-investment and university/NGO research partnerships.',
      barriersToSolution: 'High upfront capital and long payback horizons for emerging-sector technology; small domestic market/talent pool for marine biotech and ocean-renewable specialties; limited access to early-stage prototyping resources.',
      solutionsToBarriers: 'Blended finance / catalytic capital for early-stage blue-tech pilots; partnerships with research institutions (BRIN) and international programmes; talent development via marine R&D and education.',
      insightsForIIX: 'Emerging sectors (blue carbon science, biotech, ocean-renewable) represent a longer-horizon diversification opportunity for IIX pipelines.'
    },
    {
      id: 'b4',
      name: 'Incomplete Fisheries Management Area (WPP) system and undeveloped harvest strategies',
      type: 'Institutional / Policy',
      category: 'Institutional & Policy',
      description: 'WPP councils (Lembaga Pengelola Perikanan) are recognized as a national fisheries-management priority but most still lack dedicated budgets, staff, and a strengthened legal mandate. Fishery management plans (RPP) are not yet finalized with evidence-based harvest control rules.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: false,
      commonSolution: 'Operationalize WPP councils (LPP) with dedicated budgets/staff and finalize evidence-based fishery management plans (RPP).',
      barriersToSolution: 'Cross-provincial coordination gaps; unclear division of roles across national, provincial and district government; LPPs lack legal mandate and resourcing.',
      solutionsToBarriers: 'Legal mandate and budgets for LPPs; accelerated development of harvest control rules; rights-based fishing privileges (area, effort or catch-based) linked to performance.',
      insightsForIIX: '1) Screen fisheries investees by WPP zone, since those operating where RPPs and harvest strategies are finalized will face lower long-term stock-depletion risk. 2) Where rights-based access exists, favor investees with durable, performance-linked fishing privileges as a proxy for supply security. 3) Map investments to RARE\'s MA+R sites (community managed-access areas paired with no-take zones) as proxies for both governance capacity and low depletion risk.'
    },
    {
      id: 'b5',
      name: 'MPA management is chronically underfunded relative to conservation needs',
      type: 'Financial / Institutional',
      category: 'Financial & Capital',
      description: 'Most Marine Protected Areas (MPAs) outside a few flagship sites do not generate sufficient revenue on their own to cover their estimated minimum annual management cost; comprehensive conservation and rehabilitation would require more than the revenue.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Demand-based entrance fees and a national conservation endowment fund.',
      barriersToSolution: 'Many MPAs are effectively open-access, making fee collection difficult; low visitor numbers at non-flagship sites limit own-revenue potential.',
      solutionsToBarriers: 'Revenue-transfer mechanisms that let high-performing sites retain a share while cross-subsidizing others; blended endowment combining philanthropy, development assistance, and private contributions.',
      insightsForIIX: '1) Screen prospective investments against an MPA\'s official EVIKA rating, prioritizing capital toward gold-rated MPAs with demonstrated management effectiveness, enforcement capacity, and community buy-in, and flagging bronze-rated sites for enhanced due diligence before deployment.'
    },
    {
      id: 'b6',
      name: 'Persistent data gaps on coastal ecosystem extent, quality and economic value',
      type: 'Institutional',
      category: 'Institutional & Policy',
      description: 'Data for carbon and national accounting estimates for Indonesia vary widely due to inconsistent measurement methods, and coastal natural capital is not yet fully integrated into national economic accounts (SISNERLING), limiting evidence-based investment and conservation-finance decisions.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Ecosystem health monitoring (mangrove, coral, and seagrass health indices) and extension of Natural Capital Accounting to coastal assets.',
      barriersToSolution: 'Fragmented data across ministries and monitoring projects; funding gaps for sustained long-term monitoring; limited technical capacity for economic valuation of ecosystem services.',
      solutionsToBarriers: 'Continued development of LIPI\'s mangrove/coral/seagrass health indices; expansion of SISNERLING to incorporate coastal carbon and other ecosystem services; ensure calculation alignment with emerging international standards.',
      insightsForIIX: '1) Where ecosystem data is thin, naturally apply wider risk margins to natural-capital-dependent revenue projections. 2) IIX should prioritize geographies where investment potential overlaps with existing RARE/WRI ecosystem valuation studies, yielding more reliable data and higher-confidence assessments.'
    },
    {
      id: 'b7',
      name: 'Overcrowded and unmanaged visitor flow at marine and coastal tourism sites',
      type: 'Market / Environmental',
      category: 'Environmental & Climate',
      description: 'Overcrowding-driven environmental damage causes millions of dollars in lost revenue. At Komodo National Park, the share of visitors encountering reef damage or marine debris rose from under 10% in 2009 to over 50% in 2017 as annual visitor numbers grew more than fivefold.',
      affectsFisheries: false,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Visitor-flow management tools (tiered/congestion pricing, minimum expenditure thresholds, scheduling apps).',
      barriersToSolution: 'Short-term revenue incentives for operators to over-service popular sites; limited local technical capacity to monitor ecological carrying capacity; fragmented destination governance.',
      solutionsToBarriers: 'Adaptive "limits of acceptable change" management rather than hard visitor caps; development of alternative attractions to redistribute visitors; Sustainable Tourism Observatory monitoring to trigger early intervention.',
      insightsForIIX: '1) Favor tourism investees at destinations with an active Integrated Tourism Master Plan (ITMP) or Sustainable Tourism Observatory, which signal lower risk of sudden, damaging site closures. 2) Track visitor growth rate at destinations as an early warning indicator.'
    },
    {
      id: 'b8',
      name: 'Nascent blue finance market and lack of standardized blue investment criteria',
      type: 'Financial / Institutional',
      category: 'Financial & Capital',
      description: 'Indonesia has begun mobilizing blue finance but private investors remain cautious without de-risked opportunities, verified environmental/social return data, and consistent natural-resource management policies to provide investor certainty.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Blended finance, guarantees paired with a standardized blue-finance taxonomy.',
      barriersToSolution: 'Vague definitions of returns; inconsistent natural-resource policy signals across sectors and provinces; small track record of blue bond/sukuk-type instruments to benchmark against.',
      solutionsToBarriers: 'Public funding to de-risk early private investment; sector-specific taxonomy and reporting criteria; coordination through a Sustainable Oceans Platform-type multi-stakeholder body.',
      insightsForIIX: '1) IIX/Orange Climate Fund can help define practical blue-finance criteria ahead of a formal national taxonomy, positioning itself as a thought leader. 2) Track alignment of the fund\'s own reporting metrics with emerging blue disclosure norms (CDP/TCFD/Blue Ocean Strategy) to ease potential future co-financing or regulations.'
    },
    {
      id: 'b9',
      name: 'Poor road, port and inter-island connectivity',
      type: 'Infrastructure',
      category: 'Infrastructure & Logistics',
      description: 'Sparse road networks, limited port access and weak inter-island transport increase logistics costs (especially outside Java) and discourage banks and buyers from engaging remote coastal MSMEs.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Targeted public infrastructure investment and logistics partnerships.',
      barriersToSolution: 'High capital cost/low ROI for government in sparsely populated areas; long project timelines beyond typical fund/investment horizons.',
      solutionsToBarriers: 'Blended public-private infrastructure financing; regional hub-and-spoke logistics models; partnerships with logistics startups (e.g. Fishlog).',
      insightsForIIX: '1) Advocate for infrastructure and connectivity in remote locations. 2) Look for logistics-tech partners (e.g. Fishlog-type) that can extend Orange Climate Fund investee reach without requiring hard infrastructure investment.'
    },
    {
      id: 'b10',
      name: 'Limited tourism-supporting infrastructure & air transport capacity',
      type: 'Infrastructure',
      category: 'Infrastructure & Logistics',
      description: 'Coastal and marine tourism destinations often lack adequate accommodation, public transportation and reliable air connectivity; domestic and international flight capacity has not returned to pre-pandemic levels, constraining visitor growth to key destinations.',
      affectsFisheries: false,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Integrated Tourism Master Plan (ITMP) guided infrastructure investment.',
      barriersToSolution: 'Long lead times and high capital intensity of transport/hospitality infrastructure; competition for public investment across many priority destinations; private investment hesitancy without demand certainty.',
      solutionsToBarriers: 'World Bank-style Integrated Tourism Master Plans (ITMP) and Super Priority Tourism Destination (DPSP) co-investment; phased infrastructure paired with demand-generation campaigns.',
      insightsForIIX: '1) Evaluate tourism-linked investees by checking if the destination is a DPSP or has an active ITMP to signal lower execution risk. 2) Favor destinations beyond Bali/Java. 3) Develop relationships with government agencies (MMAF, Kemenparekraf, BAPPENAS) to concentrate pipeline development in areas where government activity signals market readiness.'
    },
    {
      id: 'b11',
      name: 'Fragmented, outdated or inaccessible marine & fisheries data',
      type: 'Institutional',
      category: 'Institutional & Policy',
      description: 'Catch, pricing, stock-assessment and ecosystem data remain weak and fragmented across ministries, hampering evidence-based lending, policymaking and MPA management; small-scale fishers (96% of the fleet) struggle to complete e-logbooks.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Ocean accounting/big-data systems paired with simplified, trained data collection.',
      barriersToSolution: 'Low literacy/digital exclusion among small-scale fishers; limited cross-ministry data-sharing incentives/systems; funding gaps for sustained data infrastructure.',
      solutionsToBarriers: 'Simplified mobile data tools (e.g. YKAN\'s FishFace AI species identifier); targeted training/mentoring for logbook completion; continued investment in ocean-accounting partnerships.',
      insightsForIIX: '1) Use data gaps as a rationale for phased/milestone-based financing structures rather than one-off lump-sum loans. 2) Add IIX values requirements for collecting fish logs and data from loanees to track environmental impacts.'
    },
    {
      id: 'b12',
      name: 'Weak enforcement of coastal access & land-use regulation (privatisation)',
      type: 'Institutional / Social',
      category: 'Institutional & Policy',
      description: 'Private resort/tourism developments often override public beach-access rules (e.g. Perpres No. 51/2016\'s 100m access guarantee), displacing fishers and seaweed farmers and damaging shared coastal resources.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Stronger local enforcement plus community land-rights documentation.',
      barriersToSolution: 'Weak local government capacity/incentive to enforce against politically connected investors; lack of transparency in land allocation.',
      solutionsToBarriers: 'Community land/tenure certification drives; multi-stakeholder grievance and monitoring mechanisms; investor due-diligence standards requiring community consultation.',
      insightsForIIX: '1) Apply an explicit community land-rights and access-preservation screen to any tourism-adjacent investment to avoid reputational and social risk. 2) Where IIX engages with local government, ensure coastal-access enforcement is a concrete, monitorable policy to protect MSMEs.'
    },
    {
      id: 'b13',
      name: 'Lack of formal business registration, fisher ID and legal entity status',
      type: 'Institutional',
      category: 'Institutional & Policy',
      description: 'Many small-scale fishers/farmers are not registered as formal fishers (no KUSUKA card) or businesses, excluding them from government incentives, subsidized credit programmes and cooperative benefits.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Simplified registration drives (KUSUKA card, business legalization support).',
      barriersToSolution: 'Documentation costs and bureaucratic hassle perceived as unnecessary by informal operators; limited outreach in remote islands; distrust of registering with government systems.',
      solutionsToBarriers: 'Mobile/community-based registration drives; bundling registration with tangible benefits (insurance, credit access) to increase uptake; NGO-facilitated legalization support.',
      insightsForIIX: '1) Consider funding/partnering on registration outreach as a pipeline-development activity. 2) Advocate for KUSUKA card registration drives in eastern Indonesia and align future investment in these regions.'
    },
    {
      id: 'b14',
      name: 'Weak cooperative penetration & institutional capacity',
      type: 'Institutional / Social',
      category: 'Social & Human Capital',
      description: 'Only 3,308 of 12,968 coastal villages are served by a cooperative, and cooperatives are heavily concentrated in Java, leaving most coastal communities without a trusted vehicle for pooled savings, bulk purchasing, or group lending.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Cooperative formation & strengthening, particularly outside Java.',
      barriersToSolution: 'Low trust from past failed collective schemes; weak governance/leadership capacity within cooperatives; limited continuity of external support post-pilot.',
      solutionsToBarriers: 'Structured governance training and ongoing mentorship (not one-off); leverage new national programmes (Koperasi Merah Putih, HIMBARA loans to coops up to IDR 3bn) to fast-track formation outside Java.',
      insightsForIIX: '1) Given the Java-centric concentration, advocate for cooperative-strengthening investments in eastern Indonesia. 2) Use cooperative membership/health as a proxy for community "investment readiness" in pipeline screening.'
    },
    {
      id: 'b15',
      name: 'Governance fragmentation across ministries/agencies (restoration, MPAs)',
      type: 'Institutional / Policy',
      category: 'Institutional & Policy',
      description: 'Overlapping mandates between MMAF, KLHK, BAPPENAS, local governments and others slow coordinated implementation of blue economy programmes (mangrove restoration, MPA management, financing standards), diluting policy impact.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Cross-ministry coordination platforms (e.g. proposed National Coastal Financial Inclusion Initiative).',
      barriersToSolution: 'Institutional inertia and competing agency priorities; lack of standardized definitions for blue economy investments, limiting blended/private capital flow.',
      solutionsToBarriers: 'Following the Blue Economy Roadmap; standardized blue-finance taxonomy and reporting criteria across ministries.',
      insightsForIIX: '1) IIX/Orange Climate Fund can add value by adopting/contributing to a clear blue-finance taxonomy for its own investment criteria. 2) Track alignment of investees\' provinces/sectors with priority national programmes (Blue Economy Roadmap phases) to anticipate policy tailwinds.'
    },
    {
      id: 'b16',
      name: 'Raw material export dependency & limited local processing/value capture',
      type: 'Market / Value Chain',
      category: 'Infrastructure & Logistics',
      description: 'Around 93% of seaweed exports leave Indonesia unprocessed, and fisheries products are mostly shipped raw to processors concentrated in Java, so coastal producers capture little of the downstream value.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Investment in local processing/downstream facilities and certification.',
      barriersToSolution: 'High capital cost and technical know-how required for processing; limited access to export-standard quality certification (HACCP, ASC, MSC); logistics costs of moving inputs to existing facilities.',
      solutionsToBarriers: 'Targeted capex financing for processing equipment; technical assistance for certification (as MARI Oceans achieved HACCP for seaweed exports); contract farming with larger corporates to guarantee off-take.',
      insightsForIIX: '1) Fishers and farmers that invest in processing infrastructure (seaweed drying, fish floss/crackers) have seen strong family income uplift (10-48%), with most work done by women. 2) Screening for certified sellers (HACCP/ASC/MSC) opens premium markets and de-risks investees.'
    },
    {
      id: 'b17',
      name: 'Weak food safety, quality and traceability standards',
      type: 'Market / Value Chain',
      category: 'Infrastructure & Logistics',
      description: 'Products are often contaminated due to low fisher/farmer awareness of food safety practices and lack of government/corporate oversight; buyers in premium markets require traceable, certified origin, which most MSMEs cannot supply.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Traceability tools and quality/hygiene training paired with certification support.',
      barriersToSolution: 'Cost of hygiene infrastructure (e.g. stainless steel processing tables); low awareness/training coverage; limited enforcement of food-safety standards.',
      solutionsToBarriers: 'Subsidized/co-financed hygiene equipment upgrades; traceability digital tools linked to certification pathways; training embedded in existing capacity-building programmes.',
      insightsForIIX: '1) Traceability and certification readiness should be a due-diligence checklist item for any export-oriented MSME in the pipeline. 2) Flag small, low-cost interventions (hygiene equipment, basic traceability tools) as unlocking outsized market access with high-ROI.'
    },
    {
      id: 'b18',
      name: 'Low domestic demand for fish/aquatic protein',
      type: 'Market / Social',
      category: 'Social & Human Capital',
      description: 'In some inland and mountainous regions, cultural and culinary unfamiliarity with fish as a protein source limits domestic consumption, constraining the local market MSMEs can sell into relative to export-oriented demand.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Consumer awareness/nutrition campaigns tied to local product development.',
      barriersToSolution: 'Entrenched dietary habits and low awareness of nutritional benefits; limited marketing budgets for MSME-level producers; product formats (raw fish) less convenient than processed alternatives.',
      solutionsToBarriers: 'Government-led nutrition/food security campaigns (e.g. "Gemarikan"); development of familiar processed formats (nuggets, crackers, floss) to broaden domestic appeal.',
      insightsForIIX: '1) Where relevant, frame value-added fish/aquaculture products investees produce around a nutrition/food-security narrative (SDG 2 and 3) to unlock government and demand-side support.'
    },
    {
      id: 'b19',
      name: 'Gender gaps in financial access & decision-making participation',
      type: 'Social / Institutional',
      category: 'Social & Human Capital',
      description: 'Women manage household finances and run informal micro-businesses. However, they lack access to formal financial literacy training or capacity building, and are under-represented in cooperative leadership.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Gender-inclusive financial literacy and leadership programmes.',
      barriersToSolution: 'Cultural/social norms limiting women\'s mobility and leadership roles; lack of gender-disaggregated data to design targeted interventions; time constraints due to double burdens (domestic and commercial).',
      solutionsToBarriers: 'Women-focused savings/processing groups (proven to raise household income up to 48%); leadership quotas or facilitation within cooperatives; digital tools that reduce mobility constraints (e.g. mobile banking).',
      insightsForIIX: '1) Utilize partnerships with NGOs that conduct capacity-building initiatives and market research to assess women-led or women-majority businesses for alignment with IIX\'s gender-lens investing.'
    },
    {
      id: 'b20',
      name: 'Low technical/vocational skills limiting economic diversification',
      type: 'Human Capital',
      category: 'Social & Human Capital',
      description: 'Coastal residents often possess deep-rooted attachment to a single livelihood (fishing) and lack training in processing, hospitality, digital tools or business management, limiting their ability to diversify or move into higher-value activities.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Vocational training centers tailored to local livelihoods (aquaculture, processing, hospitality).',
      barriersToSolution: 'Fixed mindset/cultural attachment to traditional livelihoods; opportunity cost of training time against daily income needs; limited availability of relevant training in remote areas.',
      solutionsToBarriers: 'Localized vocational schools (e.g. Banyuwangi\'s hospitality training school); peer-to-peer and Training-of-Trainer models to scale cost-effectively; incentivized/paid training stipends to offset opportunity costs.',
      insightsForIIX: '1) Include diversification-readiness (skills, openness to new livelihoods) as part of the social risk assessment. 2) Leverage relationships with local NGOs running training programs to understand community capacity.'
    },
    {
      id: 'b21',
      name: 'Seasonality-driven unstable tourism income for host communities',
      type: 'Market / Environmental',
      category: 'Social & Human Capital',
      description: 'Tourist arrivals peak during holidays and drop sharply off-season, creating unstable incomes for tourism-dependent workers and small businesses (hospitality, transport, guiding, souvenirs).',
      affectsFisheries: false,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Off-season product diversification and demand-smoothing campaigns.',
      barriersToSolution: 'Limited capital/skills to develop off-season offerings (eco-tourism, cultural tourism); destination marketing budgets concentrated on peak-season promotion; weather/disaster risk during monsoon seasons.',
      solutionsToBarriers: 'Diversified experience offerings (eco-tourism, cultural exchange) to extend the season; destination-level marketing campaigns (Tourism Awareness 5.0-style) targeting shoulder seasons; combine tourism with secondary off-season fisheries livelihoods.',
      insightsForIIX: '1) For tourism-dependent MSME investees, assess income diversification (e.g., a secondary livelihood in fisheries/aquaculture) as a resilience factor offsetting single-season revenue risk.'
    },
    {
      id: 'b22',
      name: 'Illegal, Unreported & Unregulated (IUU) fishing undermining local efforts',
      type: 'Environmental / Institutional',
      category: 'Environmental & Climate',
      description: 'IUU fishing is a global problem. As it persists, stocks are depleted and law-abiding small-scale fishers are undercut on price and volume by illegal operators.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: false,
      commonSolution: 'Vessel monitoring & traceability systems tied to strict law enforcement.',
      barriersToSolution: 'High surveillance/enforcement cost across a vast EEZ; limited data-sharing/interoperability between maritime agencies; weak at-sea patrol capacity in remote fishing grounds.',
      solutionsToBarriers: 'Digital vessel monitoring (VMS) and public data-sharing (e.g. Indonesia\'s Global Fishing Watch partnership); traceability requirements tied to export/certification access; community-based surveillance (POKMASWAS).',
      insightsForIIX: '1) Traceability/VMS-compliant supply chains should be treated as a premium-market enabler and factored into certification-readiness scoring for export-oriented fisheries investees.'
    },
    {
      id: 'b23',
      name: 'Increased frequency/severity of storms & extreme weather',
      type: 'Environmental',
      category: 'Environmental & Climate',
      description: 'Climate change increases the frequency of storms and extreme weather, reducing safe fishing days, damaging aquaculture ponds/cages, and disrupting tourism arrivals. Around 40% of MSMEs fail to recover after a major disaster.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Climate/parametric insurance and disaster-resilient infrastructure.',
      barriersToSolution: 'Only ~2.96% of Indonesian MSMEs hold disaster insurance and 53% have no disaster preparations; low financial literacy; lack of localized climate/parametric data; premiums seen as unaffordable.',
      solutionsToBarriers: 'Blended finance to subsidize premiums; parametric insurance tied to blue carbon/mangrove-coral credits to offset cost; financial literacy and disaster-preparedness training; early-warning systems (BMKG forecasts).',
      insightsForIIX: '1) Track and support pilots such as Rare\'s parametric insurance-with-blue-carbon-premium model as a de-risking mechanism for IIX\'s Orange Climate Fund pipeline. 2) Ensure MSMEs in the pipeline have weighed storm/disaster risk into financial planning.'
    },
    {
      id: 'b24',
      name: 'Overfishing / marine resource depletion',
      type: 'Environmental',
      category: 'Environmental & Climate',
      description: '75% of Indonesia\'s fishing areas are fully exploited or overexploited. This raises costs of production, reduces catch per effort, and threatens long-term supply for both fisheries and aquaculture feed inputs.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Marine Spatial Planning and Marine Protected Areas (MPAs) with community-based management.',
      barriersToSolution: 'Weak enforcement capacity; fragmented ocean/fisheries data; funding gap (IDR 690bn/year needed for MPA management); competing livelihoods pressure that discourages compliance.',
      solutionsToBarriers: 'Government-NGO co-management models; capacity building for community patrol/monitoring roles (e.g. YKAN\'s "mpa security guard" financing); investment in ocean accounting/data systems (GOAP, KUSUKA).',
      insightsForIIX: '1) MPA-adjacent investees show measurable cashflow gains (12-18%) — screen pipeline for enterprises operating near or supporting MPAs. 2) Advocate for fisheries management plans and MPAs (in alignment with Indonesia\'s goal of 30% of ocean protected by 2045).'
    },
    {
      id: 'b25',
      name: 'Mangrove and coastal ecosystem degradation',
      type: 'Environmental',
      category: 'Environmental & Climate',
      description: 'Mangroves are cleared for aquaculture ponds, urban expansion and illegal logging, undermining coastal protection, fisheries nurseries and blue carbon potential; only partial progress has been made against the 600,000 ha restoration target.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Nature-based restoration integrated with alternative livelihoods (Building with Nature model).',
      barriersToSolution: 'Trade-off between short-term aquaculture income and long-term restoration benefit; weak cross-ministry coordination between mangrove restoration, spatial planning and livelihoods.',
      solutionsToBarriers: 'Blended restoration financing tied to livelihood diversification (crab farming, eco-tourism); blue carbon certification and carbon-finance manuals to monetize restored areas.',
      insightsForIIX: '1) Blue carbon-linked mangrove restoration is a natural fit for the Orange Climate Fund — pair restoration financing with MSME livelihood diversification to increase community buy-in and repayment capacity.'
    },
    {
      id: 'b26',
      name: 'Coral reef degradation from unregulated tourism & climate stress',
      type: 'Environmental',
      category: 'Environmental & Climate',
      description: 'Reclamation, overcrowded dive sites, pollution and rising sea temperatures are degrading coral reefs; roughly one-third are in poor condition, undermining both marine tourism appeal and fisheries nursery habitat.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Marine Protected Areas (MPAs) with community-based management, visitor caps, and Integrated Tourism Master Plans (ITMP).',
      barriersToSolution: 'Short-term revenue incentives for operators to over-service dive sites; fragmented destination governance.',
      solutionsToBarriers: 'Capacity building for reef-safe guiding; visitor quotas built into local tourism master plans; "reef-positive" credentialing for capital flow.',
      insightsForIIX: '1) Adopt a "reef-positive" screen (similar to YKAN\'s) for any marine-tourism or nearshore-fisheries investee to protect against ecological and financial downside. 2) Prioritize destinations with an active ITMP.'
    },
    {
      id: 'b27',
      name: 'Aquaculture disease outbreaks & feed import dependence',
      type: 'Environmental / Financial',
      category: 'Environmental & Climate',
      description: 'Fish and shrimp diseases are a leading cause of crop failure; farmers often resort to antibiotics, raising food-safety risk; aquaculture is highly dependent on imported feed inputs.',
      affectsFisheries: false,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Biosecurity training / local feed value-chain development.',
      barriersToSolution: 'High upfront cost of biosecurity/quality inputs; limited smallholder access to affordable working capital during disease events; weak veterinary extension services.',
      solutionsToBarriers: 'Working capital / crop-failure insurance products; extension services and disease-monitoring apps; investment in domestic feed production using local agricultural by-products.',
      insightsForIIX: '1) Apply enhanced due diligence (transparent financials, verified production data) before investing in aquatech platforms. 2) Evaluate feed-security and biosecurity practices as a core underwriting criterion.'
    },
    {
      id: 'b28',
      name: 'Lack of formal collateral (land, boats, vehicles) for commercial lending',
      type: 'Financial',
      category: 'Financial & Capital',
      description: 'Most coastal households lack land certificates, registered boats, or other assets banks accept as collateral, as land in tidal zones is often unregistered and boats under 10 GT require no licensing.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Alternative/asset-light collateral models (using catch/receivables, group guarantees, cooperative savings).',
      barriersToSolution: 'Banks\' conservative, meritocratic lending standards; absence of legal identity documents (KTP/KK) among some remote fishers; low value/liquidity of alternative collateral in bank risk models.',
      solutionsToBarriers: 'Government-backed credit guarantee schemes; land/vessel certification drives (BPN, KUSUKA registration); receivables-based or supply-chain financing (fish-as-collateral models).',
      insightsForIIX: '1) Prioritize investees already KUSUKA-registered or supported by land/vessel certification programs. 2) Explore structuring receivables- or purchase-order-based financing (buyer-backed) for MSMEs.'
    },
    {
      id: 'b29',
      name: 'Middleman (tengkulak) debt bondage trapping producers',
      type: 'Financial',
      category: 'Financial & Capital',
      description: 'Fishers borrow from middlemen under non-collateral, tied-sale arrangements. Around 70% of fisheries without nearby market access sell to local traders/middlemen at non-competitive prices, trapping them in structural debt dependency.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Direct-to-market digital platforms and cooperative aggregation.',
      barriersToSolution: 'Limited digital literacy and connectivity in remote areas; entrenched trust relationships with middlemen who also provide informal social safety nets.',
      solutionsToBarriers: 'Digital marketplaces that also offer micro-credit (e.g. Aruna model); cooperative/KUD strengthening to replace middleman financing roles with formal group lending.',
      insightsForIIX: '1) Screen investees on the % of catch/produce still sold via middlemen (high percentage represents a major value-capture opportunity). 2) Consider digital marketplace investments as a portfolio-level lever.'
    },
    {
      id: 'b30',
      name: 'Seasonal/volatile income mismatched to standard loan repayment schedules',
      type: 'Financial',
      category: 'Financial & Capital',
      description: 'Capture fisheries and tourism income is highly seasonal and weather-dependent; standard fixed-installment MSME loans do not accommodate lean-season cash shortfalls, contributing to high NPLs.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: true,
      commonSolution: 'Grace-period / seasonally-adjusted repayment structures.',
      barriersToSolution: 'Financial institutions view income variability as high credit risk; limited actuarial/weather data to design grace periods systematically; administrative difficulty of flexible scheduling.',
      solutionsToBarriers: 'BMKG-linked seasonal grace-period lending (planned, income-adjusted repayment rather than default); blended/catalytic finance to absorb first-loss risk.',
      insightsForIIX: '1) Structure debt instruments for capture-fisheries and tourism MSMEs to include a seasonal grace period rather than standard fixed amortization. 2) Use BMKG seasonal forecasts as an underwriting input.'
    },
    {
      id: 'b31',
      name: 'Low financial literacy and short-term/survival-oriented spending behavior',
      type: 'Financial / Human Capital',
      category: 'Social & Human Capital',
      description: 'Households often spend daily income immediately, with little saving or budgeting, leaving families vulnerable to shocks (weather, illness, price drops).',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Structured financial literacy & savings-club training.',
      barriersToSolution: 'Time/opportunity cost of training for daily-wage households; limited follow-up/mentoring after one-off training sessions.',
      solutionsToBarriers: 'Peer-led savings groups (Kelompok Simpan Pinjam) with ongoing mentorship, not one-off training; embed literacy training into value-added processing programs.',
      insightsForIIX: '1) Incentivize investees to co-deliver financial literacy alongside capital deployment (such as Rare\'s Sulawesi savings-group model).'
    },
    {
      id: 'b32',
      name: 'Very low fisheries/coastal sector credit disbursement (KUR/UMI)',
      type: 'Financial / Institutional',
      category: 'Financial & Capital',
      description: 'The marine and fisheries sector receives only ~2.3% of national KUR disbursement (vs 23% for agriculture, 50-60% for trade/production), and fisheries-related MSMEs capture only ~1.06% of total commercial bank MSME loans.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Sector-specific credit targets/quotas and blended concessional credit lines.',
      barriersToSolution: 'Perceived high risk/NPL in the sector deters banks; lack of dedicated blue-finance product lines; limited government incentive structure to prioritize fisheries lending.',
      solutionsToBarriers: 'Dedicated blue-finance instruments (concessional loans, blended finance, sustainability-linked credit); credit guarantee schemes to de-risk bank participation; expand JARING-type multi-bank programmes.',
      insightsForIIX: '1) IIX/Orange Climate Fund can position as a blended-finance bridge specifically targeting the financing gap to investors that are part of international blue coalitions. 2) Track local KUR disbursement trends to identify where private capital is most additive.'
    },
    {
      id: 'b33',
      name: 'Reluctance to expand business or save beyond day-to-day needs',
      type: 'Social / Cultural',
      category: 'Social & Human Capital',
      description: 'Many micro-SME operators do not want to expand their business. This is commonly seen among women entrepreneurs, who often cite a reluctance to out-earn husbands or peers, and concerns that expanding business takes away from domestic roles.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: true,
      commonSolution: 'Do not impose commercial expansion on unwilling participants; focus on structural stabilization, peer groups and gender-transformative training.',
      barriersToSolution: 'Deeply entrenched patriarchal social structures and community expectations; fear of domestic conflict or community isolation.',
      solutionsToBarriers: 'Partnering with local women-centric cooperatives and gender-equity NGOs; designing savings clubs that operate within community comfort zones.',
      insightsForIIX: '1) Leverage relationships with local NGOs running capacity-building programs to understand local communities\' willingness and readiness to grow, avoiding imposing misaligned commercial targets.'
    },
    {
      id: 'b34',
      name: 'Inadequate cold chain, storage & processing infrastructure',
      type: 'Infrastructure',
      category: 'Infrastructure & Logistics',
      description: 'Limited cold storage, drying facilities and processing plants force MSMEs to sell raw/low-value product quickly at low margins, causing high post-harvest losses and quality degradation.',
      affectsFisheries: true,
      affectsAquaculture: true,
      affectsTourism: false,
      commonSolution: 'Investment in shared/community cold-chain and processing facilities.',
      barriersToSolution: 'High capital cost of cold-chain equipment; limited access to credit for infrastructure investment; electricity/logistics gaps in remote coastal areas.',
      solutionsToBarriers: 'Concessional credit for cold-chain purchase; public-private co-financing of shared facilities (ports, TPIs); processing/downstream investment by the private sector.',
      insightsForIIX: '1) Value-added processing (fish floss, crackers, dried seaweed) investments consistently raise household incomes. 2) Prioritize cooperatives focused on cold-chain and processing infrastructure as a high-impact investment theme.'
    },
    {
      id: 'b35',
      name: 'Insufficient Fish Auction Houses (TPI) / market infrastructure',
      type: 'Infrastructure / Market Access',
      category: 'Infrastructure & Logistics',
      description: 'Only 409 of 12,968 coastal villages have access to a TPI (~1 per 31.7 villages), forcing most fishers to sell to middlemen or local markets without transparent price discovery.',
      affectsFisheries: true,
      affectsAquaculture: false,
      affectsTourism: false,
      commonSolution: 'Expansion of the TPI network and digital price-transparency tools.',
      barriersToSolution: 'High infrastructure cost and low population density in remote islands; weak logistics connecting villages to auction points; administrative barriers to siting new TPIs.',
      solutionsToBarriers: 'Digital auction/pricing platforms as a lower-cost intermediate solution; mobile/pop-up auction models; private digital marketplaces (e.g. Aruna) as complements to physical TPIs.',
      insightsForIIX: '1) For fisheries MSMEs far from a TPI, evaluate whether digital marketplace partnerships can substitute for physical market access. 2) Use distance-to-TPI as a screening variable for pricing/margin risk in fisheries investments.'
    }
  ];

  // Memoized filters
  const filteredBarriers = useMemo(() => {
    return barriers.filter(b => {
      // Category classification filter
      const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
      
      // Sector filter
      let matchesSector = true;
      if (selectedSector === 'fisheries') matchesSector = b.affectsFisheries;
      else if (selectedSector === 'aquaculture') matchesSector = b.affectsAquaculture;
      else if (selectedSector === 'tourism') matchesSector = b.affectsTourism;

      // Text search query
      const matchesSearch = searchQuery === '' || 
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.commonSolution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.insightsForIIX.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.type.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSector && matchesSearch;
    });
  }, [selectedCategory, selectedSector, searchQuery]);

  // Current selected item details
  const currentBarrier = useMemo(() => {
    const found = barriers.find(b => b.id === selectedBarrierId);
    if (found && filteredBarriers.some(b => b.id === found.id)) {
      return found;
    }
    return filteredBarriers[0] || barriers[0];
  }, [selectedBarrierId, filteredBarriers]);

  // Handler for category select
  const handleCategoryClick = (category: typeof selectedCategory) => {
    setSelectedCategory(category);
    const matching = barriers.filter(b => {
      const catMatch = category === 'all' || b.category === category;
      const secMatch = selectedSector === 'all' || 
        (selectedSector === 'fisheries' && b.affectsFisheries) ||
        (selectedSector === 'aquaculture' && b.affectsAquaculture) ||
        (selectedSector === 'tourism' && b.affectsTourism);
      return catMatch && secMatch;
    });
    if (matching.length > 0) {
      setSelectedBarrierId(matching[0].id);
    }
  };

  // Handler for sector filter
  const handleSectorClick = (sector: typeof selectedSector) => {
    setSelectedSector(sector);
    const matching = barriers.filter(b => {
      const catMatch = selectedCategory === 'all' || b.category === selectedCategory;
      const secMatch = sector === 'all' || 
        (sector === 'fisheries' && b.affectsFisheries) ||
        (sector === 'aquaculture' && b.affectsAquaculture) ||
        (sector === 'tourism' && b.affectsTourism);
      return catMatch && secMatch;
    });
    if (matching.length > 0) {
      setSelectedBarrierId(matching[0].id);
    }
  };

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: barriers.length,
      fisheriesCount: barriers.filter(b => b.affectsFisheries).length,
      aquacultureCount: barriers.filter(b => b.affectsAquaculture).length,
      tourismCount: barriers.filter(b => b.affectsTourism).length,
      filteredCount: filteredBarriers.length
    };
  }, [filteredBarriers]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-1">
      {/* Top Section Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <span className="text-[10px] font-bold uppercase text-rose-600 tracking-[0.2em] block">Systemic Roadblocks</span>
        <h1 className="text-3xl md:text-4xl font-light text-slate-800 leading-tight">
          Coastal Entry <span className="font-serif italic text-rose-700">Barriers & Pathways</span>
        </h1>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-3xl">
          An analytical breakdown mapping the 35 primary structural, financial, environmental, and infrastructure barriers hindering blue-economy development in Indonesia. Explore the cascading transition paths—detailing common solutions, possible barriers to those solutions, and active strategic insights for IIX.
        </p>
      </div>

      {/* Stats Counter Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Barriers</span>
          <span className="text-2xl font-light text-slate-800 font-mono">{stats.total}</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] uppercase font-bold text-sky-600 block">Affects Fisheries</span>
          <span className="text-2xl font-light text-sky-850 font-mono">{stats.fisheriesCount}</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] uppercase font-bold text-emerald-600 block">Affects Aquaculture</span>
          <span className="text-2xl font-light text-emerald-850 font-mono">{stats.aquacultureCount}</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] uppercase font-bold text-amber-600 block">Affects Tourism</span>
          <span className="text-2xl font-light text-amber-850 font-mono">{stats.tourismCount}</span>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Area: Filter Controls & Interactive Table (cols 1 to 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filters & Search Row */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            
            {/* Category Filter */}
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">Filter Classifications</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Categories' },
                  { id: 'Institutional & Policy', label: 'Institutional / Policy' },
                  { id: 'Environmental & Climate', label: 'Environmental / Climate' },
                  { id: 'Financial & Capital', label: 'Financial / Capital' },
                  { id: 'Infrastructure & Logistics', label: 'Infrastructure / Logistics' },
                  { id: 'Social & Human Capital', label: 'Social / Human Capital' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleCategoryClick(item.id as any)}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all border ${
                      selectedCategory === item.id
                        ? 'bg-rose-950 text-white border-rose-950 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sector Impact Filter */}
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">Filter Impacted Sectors</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Sectors' },
                  { id: 'fisheries', label: 'Fisheries' },
                  { id: 'aquaculture', label: 'Aquaculture' },
                  { id: 'tourism', label: 'Tourism' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSectorClick(item.id as any)}
                    className={`text-[11px] font-semibold px-4 py-1.5 rounded-lg transition-all border ${
                      selectedSector === item.id
                        ? 'bg-sky-950 text-white border-sky-950 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Search barriers, solutions, pathways, or IIX insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-600 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Interactive Table Container */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="px-5 py-4 border-b border-slate-150 bg-slate-50/70 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">Barriers Matrix</h3>
                <p className="text-[10px] text-slate-400 font-mono">Showing {stats.filteredCount} of {stats.total} barriers</p>
              </div>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] font-bold text-rose-700 hover:underline animate-fade-in"
                >
                  Clear search
                </button>
              )}
            </div>

            <div className="overflow-x-auto max-h-[580px] overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 w-1/2">Barrier Title</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Sectors</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Category</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBarriers.length > 0 ? (
                    filteredBarriers.map((bar) => {
                      const isSelected = currentBarrier?.id === bar.id;
                      return (
                        <tr
                          key={bar.id}
                          onClick={() => setSelectedBarrierId(bar.id)}
                          className={`cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-rose-50/60 font-medium border-l-4 border-l-rose-700' 
                              : 'hover:bg-slate-50/70 border-l-4 border-l-transparent'
                          }`}
                        >
                          <td className="px-5 py-3.5">
                            <div className="space-y-1">
                              <span className="text-xs text-slate-800 font-semibold block leading-snug">{bar.name}</span>
                              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider block">{bar.type}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex flex-wrap gap-1">
                              {bar.affectsFisheries && (
                                <span className="text-[8px] font-bold uppercase tracking-wider bg-sky-50 text-sky-700 px-1 py-0.2 rounded border border-sky-100">F</span>
                              )}
                              {bar.affectsAquaculture && (
                                <span className="text-[8px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-1 py-0.2 rounded border border-emerald-100">A</span>
                              )}
                              {bar.affectsTourism && (
                                <span className="text-[8px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 px-1 py-0.2 rounded border border-amber-100">T</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="text-[9px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 inline-block font-sans truncate max-w-[140px]">
                              {bar.category}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <button
                              className={`p-1 rounded-lg transition-colors ${
                                isSelected ? 'bg-rose-900 text-white' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-5 py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center gap-2">
                          <AlertTriangle className="h-8 w-8 text-slate-300" />
                          <span className="text-xs">No active barriers match your search or filter parameters.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Area: Explainer / Details Panel (cols 8 to 12) */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {currentBarrier ? (
              <motion.div
                key={currentBarrier.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl border-2 border-slate-950 shadow-sm overflow-hidden"
              >
                {/* Panel Header */}
                <div className="bg-rose-950 text-white p-6 space-y-3 relative">
                  <div className="absolute top-4 right-4 bg-rose-900/60 text-rose-200 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-rose-700/50">
                    ID: {currentBarrier.id.toUpperCase()}
                  </div>
                  
                  <span className="text-[9px] font-bold uppercase tracking-widest text-rose-400 block font-mono">
                    Systemic Barrier Profile
                  </span>
                  
                  <h2 className="text-lg md:text-xl font-serif font-bold text-white tracking-tight leading-snug">
                    {currentBarrier.name}
                  </h2>
                  
                  <div className="flex gap-2 items-center">
                    <span className="text-[10px] text-slate-300 font-mono bg-rose-900 px-2 py-0.5 rounded">
                      {currentBarrier.category}
                    </span>
                    <div className="flex gap-1.5 ml-2">
                      {currentBarrier.affectsFisheries && (
                        <span className="text-[8px] font-bold uppercase tracking-wider bg-sky-900 text-sky-200 px-1.5 py-0.5 rounded">Fisheries</span>
                      )}
                      {currentBarrier.affectsAquaculture && (
                        <span className="text-[8px] font-bold uppercase tracking-wider bg-emerald-900 text-emerald-200 px-1.5 py-0.5 rounded">Aquaculture</span>
                      )}
                      {currentBarrier.affectsTourism && (
                        <span className="text-[8px] font-bold uppercase tracking-wider bg-amber-900 text-amber-200 px-1.5 py-0.5 rounded">Tourism</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-6">
                  
                  {/* Summary / Description */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase text-rose-700 tracking-wider block font-mono">Core Challenge Description</span>
                    <p className="text-xs text-slate-700 leading-relaxed bg-rose-50/40 p-4 rounded-xl border border-rose-100 font-sans">
                      {currentBarrier.description}
                    </p>
                  </div>

                  {/* Transition Pathway Section */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider block font-mono">CASCADING PATHWAY TRANSITION</span>
                    
                    {/* Step 1: Common Solution */}
                    <div className="relative pl-6 border-l-2 border-slate-200 space-y-1">
                      <div className="absolute -left-[6px] top-1.5 w-[10px] h-[10px] rounded-full bg-emerald-500 border border-white" />
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Common Solution</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed pl-1">
                        {currentBarrier.commonSolution}
                      </p>
                    </div>

                    {/* Step 2: Barriers to Solution */}
                    <div className="relative pl-6 border-l-2 border-slate-200 space-y-1">
                      <div className="absolute -left-[6px] top-1.5 w-[10px] h-[10px] rounded-full bg-amber-500 border border-white" />
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        <span>Roadblock / Barriers to Solution</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed pl-1">
                        {currentBarrier.barriersToSolution}
                      </p>
                    </div>

                    {/* Step 3: Solutions to Barriers */}
                    <div className="relative pl-6 space-y-1">
                      <div className="absolute -left-[6px] top-1.5 w-[10px] h-[10px] rounded-full bg-sky-500 border border-white" />
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <Compass className="h-3.5 w-3.5 text-sky-600" />
                        <span>Overcoming Roadblocks / Solutions to Barriers</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed pl-1">
                        {currentBarrier.solutionsToBarriers}
                      </p>
                    </div>

                  </div>

                  {/* Highlighted Strategic Insights for IIX */}
                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-orange-100 rounded-lg">
                        <Lightbulb className="h-4 w-4 text-orange-600 shrink-0" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-800 block font-mono">
                          Strategic Insights for IIX
                        </span>
                        <span className="text-[9px] text-slate-400 block font-sans">Investment & fund strategy considerations</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {parseInsights(currentBarrier.insightsForIIX).map((insight, idx, arr) => {
                        const phase = orangePhases[idx % orangePhases.length];
                        return (
                          <div 
                            key={idx}
                            className={`${phase.bg} ${phase.text} ${phase.accentLine} p-3.5 rounded-xl border transition-all duration-200 relative overflow-hidden shadow-2xs`}
                          >
                            {/* Subtle light bulb watermark inside */}
                            <div className="absolute -bottom-4 -right-4 text-orange-500/5 transform rotate-12 pointer-events-none">
                              <Lightbulb className="h-16 w-16" />
                            </div>
                            <div className="flex gap-2.5 relative z-10 items-start">
                              {arr.length > 1 && (
                                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border h-fit shrink-0 ${phase.badge}`}>
                                  Insight {idx + 1}
                                </span>
                              )}
                              <p className="text-xs leading-relaxed font-sans font-medium whitespace-pre-line">
                                {insight.replace(/^\d+[\)\.]\s*/, '')}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-slate-400">
                <AlertTriangle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs">Select a barrier from the matrix list to view its cascading solutions and IIX insights.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
