import React, { useState, useMemo } from 'react';
import { Search, Filter, Shield, Briefcase, Coins, LineChart, Globe, HelpCircle, Users, BookOpen, AlertTriangle, ArrowRight, CheckSquare, Sparkles, ExternalLink } from 'lucide-react';

export interface AdvisoryRecord {
  theme: string;
  sector: string;
  insight: string;
  team: string;
  stage: string;
  leverage: string;
  category: string;
  location: string;
}

export const ADVISORY_DATA: AdvisoryRecord[] = [
  // --- CREDIT TEAM (26 records from screenshots) ---
  {
    theme: "Aquatech governance (post-eFishery)",
    sector: "Aquaculture",
    insight: "Evaluate feed-security and biosecurity practices as a core underwriting criterion for aquaculture MSMEs in the pipeline.",
    team: "Credit Team",
    leverage: "Add feed-security and biosecurity assessment to underwriting criteria for aquaculture MSMEs.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Aquatech governance (post-eFishery)",
    sector: "Aquaculture",
    insight: "Given the eFishery governance scandal, apply enhanced due diligence (transparent financials, verified production data) before investing in aquatech platforms.",
    team: "Credit Team",
    leverage: "Apply enhanced due diligence to aquatech platforms.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Blue-carbon mangrove restoration",
    sector: "Aquaculture",
    insight: "Flag mangrove-dependent aquaculture investees for restoration co-benefit / carbon-credit structuring.",
    team: "Credit Team",
    leverage: "Flag mangrove dependency during due diligence and factor restoration co-benefits into risk and valuation.",
    category: "Underwriting",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Fisheries stock-depletion risk (WPP)",
    sector: "Fisheries",
    insight: "Screen fisheries investees by WPP (fisheries management area) zone, since those operating where RPPs and harvest strategies are finalized face lower long-term stock-depletion risk.",
    team: "Credit Team",
    leverage: "Treat fisheries management areas (WPP) with RPP, M+AR, or harvest-strategy status as a positive supply-security risk screen.",
    category: "Underwriting",
    location: "Policy - Fisheries Dimension"
  },
  {
    theme: "Fisheries stock-depletion risk (WPP)",
    sector: "Fisheries",
    insight: "Where rights-based access exists, favor investees with durable, performance-linked fishing privileges as a proxy for supply security.",
    team: "Credit Team",
    leverage: "Treat durable, performance-linked access rights as a positive supply-security risk screen.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Fisheries",
    insight: "Use distance-to-TPI as a Pre-Screening variable for pricing/margin risk in fisheries investees.",
    team: "Credit Team",
    leverage: "Add distance-to-TPI as a pricing / margin-risk pre-screening variable.",
    category: "Underwriting",
    location: "IBEI - Economy Dimension"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "Pre-Screening for certified sellers (HACCP / ASC / MSC) opens premium export markets and de-risks investees.",
    team: "Credit Team",
    leverage: "Treat VMS/supply chain traceability and HACCP / ASC / MSC certification as de-risking factors that signal market-readiness and export growth potential.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Middleman disintermediation",
    sector: "Fisheries",
    insight: "Screen investees on the % of catch/produce still sold via middlemen - high upside for ROI and impact.",
    team: "Credit Team",
    leverage: "Use middleman-dependence % as a upside indicator for RRI.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "MPA-adjacent investees show measurable CPUE spillover gains (12-18%) - screen the pipeline for enterprises operating near or supporting MPAs as lower-risk, higher-upside targets, using the Ocean Accounting Indonesia GIS Map.",
    team: "Credit Team",
    leverage: "Use MPA proximity (Sidak Ekosiem GIS map) and EViKA MPA sustainable or optimum-status as a positive risk/upside signal in fisheries investees.",
    category: "Underwriting",
    location: "Policy - Conservation Dimension & MFBEI - Ecology Dimension"
  },
  {
    theme: "Registration & collateral access",
    sector: "Fisheries",
    insight: "Prioritize investees/partners already KUSUKA-registered or supported by land/vessel certification programs to lower onboarding friction.",
    team: "Credit Team",
    leverage: "Treat KUSUKA / land-vessel certification as a market-access and de-risking factor.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Seasonality & cash-flow structuring",
    sector: "Fisheries",
    insight: "Use BMKG seasonal forecasts as an underwriting input when structuring loan covenants for fisheries-dependent investees.",
    team: "Credit Team",
    leverage: "Incorporate BMKG seasonal and IPCC climate data into risk models and underwriting.",
    category: "Underwriting",
    location: "Climate Simulator"
  },
  {
    theme: "Seasonality & cash-flow structuring",
    sector: "Fisheries; Tourism",
    insight: "Structure debt instruments for capture-fisheries and tourism MSMEs to include a seasonal grace period rather than standard fixed amortization.",
    team: "Credit Team",
    leverage: "Model seasonal cash-flow in underwriting and set covenants and repayment schedules accordingly.",
    category: "Underwriting",
    location: ""
  },
  {
    theme: "Cooperative strengthening (outside Java)",
    sector: "Sector-Agnostic",
    insight: "Use cooperative membership/health as a proxy for community 'investment readiness' in pipeline Pre-Screening.",
    team: "Credit Team",
    leverage: "Factor cooperative health into borrower and community risk assessment.",
    category: "Underwriting",
    location: "Partners and Pipeline & MFBEI Social Dimension"
  },
  {
    theme: "Disaster de-risking",
    sector: "Sector-Agnostic",
    insight: "Track and support pilots such as RARE's parametric insurance-with-blue-carbon-premium model as a de-risking mechanism for the Orange Climate Fund pipeline.",
    team: "Credit Team",
    leverage: "Treat confirmed parametric cover as a downside-risk offset for climate-exposed investees, and monitor it stays in force.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Ecosystem-data confidence",
    sector: "Sector-Agnostic",
    insight: "Where ecosystem data is thin, apply wider risk margins to natural-capital-dependent revenue projections (e.g., reef-based tourism, mangrove-linked aquaculture).",
    team: "Credit Team",
    leverage: "Apply risk margins these natural-capital-dependent MSMEs where ecosystem data is thin, while utilizing WRI SEEA (Ecosystem Accounting) to properly value nature and marine services.",
    category: "Underwriting",
    location: "WRI SEEA"
  },
  {
    theme: "Livelihood diversification readiness",
    sector: "Sector-Agnostic",
    insight: "Treat diversification-readiness (skills, openness to new livelihoods) as part of risk assessment.",
    team: "Credit Team",
    leverage: "Include livelihood-diversification readiness as a resilience factor in risk assessment.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Natural-capital valuation (WRI SEEA)",
    sector: "Sector-Agnostic",
    insight: "Use WRI SEEA (Ecosystem / Ecosystem-Service Accounting) to properly value nature and marine services. [Applies across fisheries, aquaculture and tourism deals.]",
    team: "Credit Team",
    leverage: "Apply SEEA ecosystem-accounting values when valuing natural-capital-dependent revenue and collateral, improving accuracy of risk-adjusted valuations.",
    category: "Underwriting",
    location: "WRI SEEA"
  },
  {
    theme: "Pollution & watershed exposure",
    sector: "Sector-Agnostic",
    insight: "Screen MSMEs for watershed / river-mouth proximity, as pollution exposure is a destination-level risk for tourism investees and a supply-chain quality risk for fisheries/aquaculture investees.",
    team: "Credit Team",
    leverage: "Screen for watershed / river-mouth pollution exposure as a location and supply-chain risk factor.",
    category: "Underwriting",
    location: "Google Maps"
  },
  {
    theme: "Regulatory jurisdiction mapping",
    sector: "Sector-Agnostic",
    insight: "Map which ministry / provincial authority governs a given investee's location and activity early in due diligence.",
    team: "Credit Team",
    leverage: "Identify the governing ministry / provincial authority early in due diligence to map regulatory risk.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data / MFBEI Policy Dimension"
  },
  {
    theme: "Community land rights & coastal access",
    sector: "Tourism",
    insight: "Apply an explicit community land-rights and access-preservation screen to any tourism-adjacent investment to avoid reputational and social risk.",
    team: "Credit Team",
    leverage: "Add a community land-rights / access-preservation screen to due diligence for tourism-adjacent deals.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data / MFBEI Social Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "For tourism-linked investees, confirm the destination has (or push for) an Integrated & Sustainable Tourism Development Plan (ITMP) to lower disaster/reputational risk before investment.",
    team: "Credit Team",
    leverage: "Add ITMP presence to the due diligence checklist for tourism investees as a disaster/reputational-risk screen before deployment.",
    category: "Underwriting",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "Prioritize destinations with an active ITMP as lower climate-risk pipeline.",
    team: "Credit Team",
    leverage: "Use ITMP as a lower-environmental-risk screen.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data / Policy - Conservation Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "Track visitor-growth rate at an investee's destination as an early-warning indicator, since rapid unmanaged growth has preceded costly closures elsewhere in the region.",
    team: "Credit Team",
    leverage: "Monitor visitor growth as an ongoing portfolio-risk signal.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "MPA management quality (EVIKA)",
    sector: "Tourism",
    insight: "For tourism investees near MPAs, confirm whether ecosystem-service fees are being reinvested in management, since reef health underpins the investee's own revenue base.",
    team: "Credit Team",
    leverage: "Verify ecosystem-service-fee reinvestment as a revenue-sustainability check for MPA-adjacent tourism investees.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "MPA management quality (EVIKA)",
    sector: "Tourism",
    insight: "Screen prospective investments against an MPA's official EVIKA rating - prioritize gold-rated MPAs with demonstrated management effectiveness, and flag bronze-rated sites for enhanced DD or technical assistance before deployment.",
    team: "Credit Team",
    leverage: "Use EVIKA MPA-management ratings to prioritize gold-rated sites and flag bronze for enhanced due diligence.",
    category: "Underwriting",
    location: "Policy - Conservation Dimension"
  },
  {
    theme: "Reef-positive Investment",
    sector: "Tourism; Fisheries",
    insight: "Adopt a 'reef-positive' screen (similar to YKAN's) for any marine-tourism or nearshore-fisheries investee to protect both ecological and financial downside.",
    team: "Credit Team",
    leverage: "Add a reef-positive screen to due diligence for marine-tourism and nearshore-fisheries investees, treating bad reef health as a financial-downside factor.",
    category: "Underwriting",
    location: "Requires MSME-Specific Data / Policy - Conservation Dimension"
  },

  // --- IMPACT PARTNERS TEAM (30 records from screenshots) ---
  {
    theme: "Aquatech governance (post-eFishery)",
    sector: "Aquaculture",
    insight: "Evaluate feed-security and biosecurity practices as a core underwriting criterion for aquaculture MSMEs in the pipeline.",
    team: "Impact Partners",
    leverage: "Offer TA and capacity building aimed strengthening MSMEs' biosecurity and feed-security.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Blue-carbon mangrove restoration",
    sector: "Aquaculture",
    insight: "Blue carbon-linked mangrove restoration is a natural fit for the Orange Climate Fund - pair restoration financing with MSME livelihood diversification (crab farming, eco-tourism) to increase community buy-in and repayment capacity.",
    team: "Impact Partners",
    leverage: "Source pipeline from cooperatives and village-owned enterprises that structure paired restoration + livelihood (crab farming, eco-tourism).",
    category: "Dashboard",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Fisheries stock-depletion risk (WPP)",
    sector: "Fisheries",
    insight: "Map investments to RARE's MA+R sites (community managed-access areas paired with no-take zones), using them as proxies for governance capacity and low depletion risk.",
    team: "Impact Partners",
    leverage: "Source pipeline from RARE's MA+R location.",
    category: "Dashboard",
    location: "Policy - Fisheries Dimension"
  },
  {
    theme: "Fisheries stock-depletion risk (WPP)",
    sector: "Fisheries",
    insight: "Where rights-based access exists, favor investees with durable, performance-linked fishing privileges as a proxy for supply security.",
    team: "Impact Partners",
    leverage: "Prioritize investees holding secure rights-based access.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Gender-lens sourcing & assessment",
    sector: "Fisheries",
    insight: "Fishers and farmers who invest in processing infrastructure (seaweed drying, fish floss/crackers) have seen strong family income uplift (10-48% observed), and most of the processing work is done by women.",
    team: "Impact Partners",
    leverage: "Prioritize the processing industry for fisheries and aquaculture to enhance impact and promote gender-focused investments.",
    category: "Dashboard",
    location: "BAPPENAS - Blue Economy Roadmap 2nd"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Fisheries",
    insight: "Use distance-to-TPI as a Pre-Screening variable for pricing/margin risk in fisheries investees.",
    team: "Impact Partners",
    leverage: "Map distance-to-TPI across pipeline geographies.",
    category: "Dashboard",
    location: "IBEI - Economy Dimension"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "Traceability / VMS-compliant supply chains should be treated as a premium-market enabler and factored into certification-readiness scoring for export-oriented fisheries investees.",
    team: "Impact Partners",
    leverage: "Support VMS / traceability adoption to enable premium-market access.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "Traceability and certification readiness should be a due-diligence checklist item for any export-oriented MSME, since it directly gates access to premium buyers.",
    team: "Impact Partners",
    leverage: "Provide TA on traceability and certification to open premium-buyer access.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "For fisheries MSMEs far from a TPI, evaluate whether a digital-marketplace partnership (Aruna-style) or technical literacy (Fishface catch ID, WhatsApp pre-selling) could substitute for physical market access and improve realized prices.",
    team: "Impact Partners",
    leverage: "Provide TA and broker marketplace / tech partnerships for remote fisheries MSMEs to improve price realization.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "Pre-Screening for certified sellers (HACCP / ASC / MSC) opens premium export markets and de-risks investees.",
    team: "Impact Partners",
    leverage: "Support investees toward certification to unlock premium export markets.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "MPA-adjacent investees show measurable CPUE spillover gains (12-18%) - screen the pipeline for enterprises operating near or supporting MPAs as lower-risk, higher-upside targets, using the Ocean Accounting Indonesia GIS Map.",
    team: "Impact Partners",
    leverage: "Prioritize sourcing fisheries pipeline near or supporting MPAs given the demonstrated CPUE spillover.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension & MFBEI - Ecology Dimension"
  },
  {
    theme: "Registration & collateral access",
    sector: "Fisheries",
    insight: "Prioritize investees/partners already KUSUKA-registered or supported by land/vessel certification programs to lower onboarding friction.",
    team: "Impact Partners",
    leverage: "Prioritize KUSUKA-registered / certified enterprises in pipeline to reduce onboarding friction.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Remote infrastructure & logistics",
    sector: "Fisheries",
    insight: "Look for logistics-tech partners (Fishlog-type) that can extend Orange Climate Fund investee reach without requiring hard-infrastructure investment.",
    team: "Impact Partners",
    leverage: "Identify and partner with logistics-tech providers to extend investee market reach.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Loans",
    sector: "Fisheries",
    insight: "Flag small, low-cost interventions (hygiene equipment, basic traceability tools) as unlocking outsized market access - high-ROI, low-capital opportunities.",
    team: "Impact Partners",
    leverage: "Package small-ticket, high-impact interventions as an OCF investment opportunity.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Loans",
    sector: "Fisheries",
    insight: "Prioritize cooperatives focused on cold-chain and processing-infrastructure financing as a high-impact investment theme for the Orange Climate Fund.",
    team: "Impact Partners",
    leverage: "Source cooperative pipeline around cold-chain and processing infrastructure.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Loans",
    sector: "Fisheries",
    insight: "Value processing investments (fish floss, crackers, dried seaweed) in the fisheries sector, since processing activities consistently raise household income.",
    team: "Impact Partners",
    leverage: "Prioritize value-added processing enterprises in pipeline for their income-uplift impact.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Blue-finance taxonomy & thought leadership",
    sector: "Sector-Agnostic",
    insight: "Track alignment of investees' provinces/sectors with priority national programmes (Blue Economy Roadmap phases) to anticipate policy headwinds.",
    team: "Impact Partners",
    leverage: "Align pipeline with Blue Economy Roadmap phases to anticipate policy headwinds.",
    category: "Dashboard",
    location: "BAPPENAS - Blue Economy Roadmap 2nd"
  },
  {
    theme: "Community readiness (NGO partners)",
    sector: "Sector-Agnostic",
    insight: "Leverage relationships with NGOs running capacity-building programs to understand local communities' willingness and readiness to grow.",
    team: "Impact Partners",
    leverage: "Use NGO capacity-building partners to gauge community readiness and surface investment-ready pipeline.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Cooperative strengthening (outside Java)",
    sector: "Sector-Agnostic",
    insight: "Use cooperative membership/health as a proxy for community 'investment readiness' in pipeline Pre-Screening.",
    team: "Impact Partners",
    leverage: "Screen pipeline using cooperative membership / health as an investment-readiness proxy.",
    category: "Dashboard",
    location: "Partners and Pipeline & MFBEI Social Dimension"
  },
  {
    theme: "Disaster de-risking",
    sector: "Sector-Agnostic",
    insight: "Ensure MSMEs in the pipeline are aware of insurance and have weighed storm/disaster risk into financial planning.",
    team: "Impact Partners",
    leverage: "Deliver technical assistance so MSMEs understand insurance options and build storm/disaster contingencies into their financial plans.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Ecosystem-data confidence",
    sector: "Sector-Agnostic",
    insight: "Prioritize geographies where investment potential overlaps existing RARE / WRI ecosystem-valuation studies, yielding more reliable data and higher-confidence assessments.",
    team: "Impact Partners",
    leverage: "Overlay pipeline with RARE / WRI valuation-study coverage to target higher-data-confidence geographies.",
    category: "Dashboard",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Financial literacy co-delivery",
    sector: "Sector-Agnostic",
    insight: "Partner with NGOs and organizations that deliver financial-literacy training to identify pipeline and provide follow-up support.",
    team: "Impact Partners",
    leverage: "Use NGO financial-literacy partners as a pipeline-sourcing and post-investment support channel.",
    category: "Dashboard",
    location: "Partners and Pipeline / IBEI Social Dimension"
  },
  {
    theme: "Gender-lens sourcing & assessment",
    sector: "Sector-Agnostic",
    insight: "Use partnerships with NGOs conducting capacity-building and market research to assess women-led or women-majority businesses for alignment with IIX's gender-lens investing.",
    team: "Impact Partners",
    leverage: "Source women-led pipeline through NGO capacity-building partners.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Middleman disintermediation",
    sector: "Sector-Agnostic",
    insight: "Consider platform/tech investments (digital marketplaces) as a portfolio-level lever to unlock pricing transparency for MSMEs.",
    team: "Impact Partners",
    leverage: "Incorporate platform / marketplace plays into pipeline strategy.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Pollution & watershed exposure",
    sector: "Sector-Agnostic",
    insight: "Some circular-economy / waste-management enterprises are adjacent to the blue economy and could be flagged as blue.",
    team: "Impact Partners",
    leverage: "Flag qualifying circular-economy / waste enterprises as adjacent blue pipeline.",
    category: "Dashboard",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "For tourism-linked investees, confirm the destination has (or push for) an Integrated & Sustainable Tourism Development Plan (ITMP) to lower disaster/reputational risk before investment.",
    team: "Impact Partners",
    leverage: "Weight tourism pipeline sourcing toward ITMP-covered destinations to reduce execution risk.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "Prioritize destinations with an active ITMP as lower climate-risk pipeline.",
    team: "Impact Partners",
    leverage: "Weight pipeline sourcing toward ITMP destinations.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension"
  },
  {
    theme: "MPA management quality (EVIKA)",
    sector: "Tourism",
    insight: "Screen prospective investments against an MPA's official EVIKA rating - prioritize gold-rated MPAs with demonstrated management effectiveness, and flag bronze-rated sites for enhanced DD or technical assistance before deployment.",
    team: "Impact Partners",
    leverage: "Maintain an EVIKA-rating overlay for MPA-adjacent pipeline.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension"
  },
  {
    theme: "Loans",
    sector: "Tourism",
    insight: "Favor destinations beyond Bali/Java given development constraints concentrating in a few hubs.",
    team: "Impact Partners",
    leverage: "Source tourism pipeline outside the Bali/Java hubs.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "Reef-positive Investment",
    sector: "Tourism; Fisheries",
    insight: "Adopt a 'reef-positive' screen (similar to YKAN's) for any marine-tourism or nearshore-fisheries investee to protect both ecological and financial downside.",
    team: "Impact Partners",
    leverage: "Leverage the partnership with YKAN to prioritize reef-positive enterprises in the pipeline sourcing process.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },

  // --- OTHER TEAMS (preserved) ---

  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "IIX / Orange Climate Fund can position as a blended-finance bridge targeting the financing gap, aimed at investors in #BacktoBlue, 1000 Ocean Startups, Together for Ocean, and firms with blue CDP / TCFD targets.",
    team: "Strategic Initiatives",
    leverage: "Prioritize outreach / partnerships with nations and organizations involved in #BacktoBlue, 1000 Ocean Startups and Together for Ocean as strategy.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "Track KUR / LPMUKP business-capital disbursement trends by province/sector as an indicator of where private capital is most additive.",
    team: "Data Team",
    leverage: "Track KUR / LPMUKP disbursement by province and sector to map additionality gaps.",
    category: "Dashboard",
    location: "Blue Finance"
  },
  {
    theme: "Blue disclosure alignment",
    sector: "Sector-Agnostic",
    insight: "Track alignment of the fund's own reporting metrics with emerging blue disclosure norms (CDP/TCFD/Blue Ocean Strategy) to ease potential future co-financing or regulations.",
    team: "Data Team",
    leverage: "Track evolving TCFD/CDP disclosure norms",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Cooperative strengthening (outside Java)",
    sector: "Sector-Agnostic",
    insight: "Given the Java-centric concentration, advocate for Government and NGO cooperative-strengthening investments in eastern Indonesia / outside-Java, with future investment contingent on preset outcomes.",
    team: "Strategic Initiatives",
    leverage: "Prioritize outside-Java cooperative ecosystems in geographic strategy.",
    category: "General Strategy",
    location: "MFBEI Social Dimension"
  },
  {
    theme: "Disaster de-risking",
    sector: "Sector-Agnostic",
    insight: "Ensure MSMEs in the pipeline are aware of insurance and have weighed storm/disaster risk into financial planning.",
    team: "Strategic Initiatives",
    leverage: "Build climate/disaster-risk and insurance modules into MSME training curricula.",
    category: "General Strategy",
    location: ""
  },
  {
    theme: "Emerging blue sectors",
    sector: "Sector-Agnostic",
    insight: "Emerging sectors (blue-carbon science, biotech, ocean-renewable) represent a longer-horizon diversification opportunity.",
    team: "Strategic Initiatives",
    leverage: "Build a longer-horizon strategy for emerging blue sectors (blue-carbon science, biotech, ocean-renewable).",
    category: "General Strategy",
    location: "Sectoral Blueprint"
  },
  {
    theme: "Seasonality & cash-flow structuring",
    sector: "Fisheries",
    insight: "Use BMKG seasonal forecasts as an underwriting input when structuring loan covenants for fisheries-dependent investees.",
    team: "Data Team",
    leverage: "Integrate BMKG forecast and IPCC climate data into market monitoring.",
    category: "Dashboard",
    location: "Climate Simulator"
  },
  {
    theme: "Reef-positive Investment",
    sector: "Tourism; Fisheries",
    insight: "Adopt a 'reef-positive' screen (similar to YKAN's) for any marine-tourism or nearshore-fisheries investee to protect both ecological and financial downside.",
    team: "Data Team",
    leverage: "Track reef-positive outcomes in impact reporting to unlock future investments for reef-focused capital.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension"
  },
  {
    theme: "Registration outreach as pipeline",
    sector: "Fisheries",
    insight: "Consider funding / partnering on registration outreach as a pipeline-development activity.",
    team: "Strategic Initiatives",
    leverage: "Fund or partner on KUSUKA / business-registration outreach to build downstream pipeline.",
    category: "General Strategy",
    location: "Partners and Pipeline"
  },
  {
    theme: "Regulatory jurisdiction mapping",
    sector: "Sector-Agnostic",
    insight: "Map which ministry / provincial authority governs a given investee's location and activity early in due diligence.",
    team: "Data Team",
    leverage: "Maintain the jurisdictional / authority mapping to guide engagement.",
    category: "Dashboard",
    location: "MFBEI Policy Dimension"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "MPA-adjacent investees show measurable CPUE spillover gains (12-18%) - screen the pipeline for enterprises operating near or supporting MPAs as lower-risk, higher-upside targets, using the Ocean Accounting Indonesia GIS Map.",
    team: "Data Team",
    leverage: "Use Sidak Ekosiem Map (https://sidako.kkp.go.id/sidako/index) to overlay of pipeline vs. MPA boundaries to systematically surface these targets.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension & MFBEI - Ecology Dimension"
  },
  {
    theme: "Gender-lens sourcing & assessment",
    sector: "Fisheries",
    insight: "Fishers and farmers who invest in processing infrastructure (seaweed drying, fish floss/crackers) have seen strong family income uplift (10-48% observed), and most of the processing work is done by women.",
    team: "Orange Seal / Index",
    leverage: "Prioritize the processing industry for Orange Seal certification and gender-impact scoring.",
    category: "Dashboard",
    location: "Partners and Pipeline & MFBEI Economy Dimension"
  },
  {
    theme: "Gender-lens sourcing & assessment",
    sector: "Sector-Agnostic",
    insight: "Use partnerships with NGOs conducting capacity-building and market research to assess women-led or women-majority businesses for alignment with IIX's gender-lens investing.",
    team: "Orange Seal / Index",
    leverage: "Assess women-led / women-majority businesses (via NGO partners) against gender-lens / Orange Seal criteria.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Blue-finance taxonomy & thought leadership",
    sector: "Sector-Agnostic",
    insight: "Track alignment of investees' provinces/sectors with priority national programmes (Blue Economy Roadmap phases) to anticipate policy headwinds.",
    team: "Data Team",
    leverage: "Use roadmap-alignment analysis in market analysis.",
    category: "Dashboard",
    location: "Indonesia Blue Economy Roadmap 2nd"
  },
  {
    theme: "Community readiness (NGO partners)",
    sector: "Sector-Agnostic",
    insight: "Leverage relationships with NGOs running capacity-building programs to understand local communities' willingness and readiness to grow.",
    team: "Data Team",
    leverage: "Map NGO programs and projects as a proxy for community readiness / willingness indicators into pre-investment assessment.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Cooperative strengthening (outside Java)",
    sector: "Sector-Agnostic",
    insight: "Use cooperative membership/health as a proxy for community 'investment readiness' in pipeline Pre-Screening.",
    team: "Data Team",
    leverage: "Map cooperatives as a proxy for impact investment readiness indicator.",
    category: "Dashboard",
    location: "Partners and Pipeline & MFBEI Social Dimension"
  },
  {
    theme: "Emerging blue sectors",
    sector: "Sector-Agnostic",
    insight: "Emerging sectors (blue-carbon science, biotech, ocean-renewable) represent a longer-horizon diversification opportunity.",
    team: "Data Team",
    leverage: "Monitor emerging blue sectors for future pipeline.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Future Investment planning",
    sector: "Sector-Agnostic",
    insight: "Develop relationships with government agencies (KKP, Tourism & Creative Economy, BAPPENAS, Ministry of Cooperatives and SMEs) to align investment strategy with public infrastructure/capacity planning, concentrating pipeline where government activity signals market readiness.",
    team: "Data Team",
    leverage: "Track government infrastructure / capacity-planning signals as market-readiness indicators.",
    category: "Dashboard",
    location: "All Dashboard"
  },
  {
    theme: "Middleman disintermediation",
    sector: "Fisheries",
    insight: "Screen investees on the % of catch/produce still sold via middlemen - high upside for ROI and impact.",
    team: "Data Team",
    leverage: "Measure change in share of sales via middlemen as an income / impact metric.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "Add IIX Values requirements for collecting fish logs and data from loanees to track environmental impact and enable data-sharing / partnership with Marine Affairs and Fisheries (KKP).",
    team: "Data Team",
    leverage: "Build fish-log / catch-data collection into the impact questionnaire.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Nutrition / food-security narrative",
    sector: "Fisheries; Aquaculture",
    insight: "Frame value-added fish/aquaculture products around a nutrition / food-security narrative (SDG 2 and 3) to unlock government and demand-side support.",
    team: "Data Team",
    leverage: "Capture nutrition / food-security outcomes in impact reporting.",
    category: "Dashboard",
    location: "IBEI - Social Dimension"
  },
  {
    theme: "Disaster de-risking",
    sector: "Sector-Agnostic",
    insight: "Ensure MSMEs in the pipeline are aware of insurance and have weighed storm/disaster risk into financial planning.",
    team: "Data Team",
    leverage: "Add an insurance-awareness / disaster-planning item to the impact questionnaire to monitor resilience.",
    category: "Dashboard",
    location: "Requires MSME-Specific Data"
  },
  {
    theme: "Natural-capital valuation (WRI SEEA)",
    sector: "Sector-Agnostic",
    insight: "Use WRI SEEA (Ecosystem / Ecosystem-Service Accounting) to properly value nature and marine services. [Applies across fisheries, aquaculture and tourism deals.]",
    team: "Data Team",
    leverage: "Incorporate SEEA-based natural-capital valuation into impact measurement and reporting.",
    category: "Dashboard",
    location: "WRI SEEA"
  },
  {
    theme: "Community land rights & coastal access",
    sector: "Tourism",
    insight: "Apply an explicit community land-rights and access-preservation screen to any tourism-adjacent investment to avoid reputational and social risk.",
    team: "Data Team",
    leverage: "Monitor community land-access preservation as a social-impact / safeguard metric.",
    category: "Dashboard",
    location: "MFBEI Social Dimension"
  },

  // --- GOVERNMENT RELATIONS & RESEARCH TEAM (21 records from screenshots) ---
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "Add IIX Values requirements for collecting fish logs and data from loanees to track environmental impact and enable data-sharing / partnership with Marine Affairs and Fisheries (KKP).",
    team: "Government Relations & Research",
    leverage: "Use the aggregated catch data as the basis for data-sharing partnerships with KKP and for publications.",
    category: "Dashboard",
    location: "Conservation Dimension"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "Advocate for fisheries management plans and MPAs (aligned with Indonesia's 30%-by-2045 ocean-protection goal) and commit future investment in these regions contingent on preset outcomes.",
    team: "Government Relations & Research",
    leverage: "Advocate in policy engagements for FMPs/MPAs aligned with the 30%-by-2045 target. Fold conditional regional-investment commitments into IIX government relations strategy.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension & MFBEI - Ecology Dimension"
  },
  {
    theme: "Registration outreach as pipeline",
    sector: "Fisheries",
    insight: "Advocate for Government and NGO KUSUKA-card and business-legalization outreach in eastern Indonesia, with future investment contingent on preset outcomes.",
    team: "Government Relations & Research",
    leverage: "Advocate for government / NGO KUSUKA and business-legalization outreach in eastern Indonesia.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Nutrition / food-security narrative",
    sector: "Fisheries; Aquaculture",
    insight: "Frame value-added fish/aquaculture products around a nutrition / food-security narrative (SDG 2 and 3) to unlock government and demand-side support.",
    team: "Government Relations & Research",
    leverage: "Build the nutrition / food-security (SDG 2 & 3) narrative in publications to unlock government and demand-side support.",
    category: "Dashboard",
    location: "IBEI - Social Dimension"
  },
  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "IIX / Orange Climate Fund can position as a blended-finance bridge targeting the financing gap, aimed at investors in #BacktoBlue, 1000 Ocean Startups, Together for Ocean, and firms with blue CDP / TCFD targets.",
    team: "Government Relations & Research",
    leverage: "Produce thought-leadership positioning IIX within the blue-finance-gap narrative for these coalitions.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "Track KUR / LPMUKP business-capital disbursement trends by province/sector as an indicator of where private capital is most additive.",
    team: "Government Relations & Research",
    leverage: "Use disbursement-trend analysis in market analysis and publications to justify geographic targeting.",
    category: "Dashboard",
    location: "Blue Finance"
  },
  {
    theme: "Blue disclosure alignment",
    sector: "Sector-Agnostic",
    insight: "Track alignment of the fund's own reporting metrics with emerging blue disclosure norms (CDP/TCFD/Blue Ocean Strategy) to ease potential future co-financing or regulations.",
    team: "Government Relations & Research",
    leverage: "Monitor TCFD/CDP disclosure norms and reflect them in publications.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Blue-finance taxonomy & thought leadership",
    sector: "Sector-Agnostic",
    insight: "IIX / OCF can adopt or contribute to a clear blue-finance taxonomy for its own investment criteria ahead of a formal national standard, positioning IIX as a thought leader in conversations.",
    team: "Government Relations & Research",
    leverage: "Develop / publish a blue-finance taxonomy and use it to lead GR and policy conversations ahead of a formal national standard.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Cooperative strengthening (outside Java)",
    sector: "Sector-Agnostic",
    insight: "Given the Java-centric concentration, advocate for Government and NGO cooperative-strengthening investments in eastern Indonesia / outside-Java, with future investment contingent on preset outcomes.",
    team: "Government Relations & Research",
    leverage: "Advocate for cooperative-strengthening programs outside Java.",
    category: "Dashboard",
    location: "MFBEI Social Dimension"
  },
  {
    theme: "Emerging blue sectors",
    sector: "Sector-Agnostic",
    insight: "Emerging sectors (blue-carbon science, biotech, ocean-renewable) represent a longer-horizon diversification opportunity.",
    team: "Government Relations & Research",
    leverage: "Track and thought-lead on emerging blue-sector developments.",
    category: "Dashboard",
    location: "Sectoral Blueprint"
  },
  {
    theme: "Financial literacy co-delivery",
    sector: "Sector-Agnostic",
    insight: "Partner with NGOs and organizations that deliver financial-literacy training to identify pipeline and provide follow-up support.",
    team: "Government Relations & Research",
    leverage: "Coordinate NGO training partnerships within the capacity-building strategy.",
    category: "Dashboard",
    location: "Partners and Pipeline / IBEI Social Dimension"
  },
  {
    theme: "Future Investment planning",
    sector: "Sector-Agnostic",
    insight: "Develop relationships with government agencies (KKP, Tourism & Creative Economy, BAPPENAS, Ministry of Cooperatives and SMEs) to align investment strategy with public infrastructure/capacity planning, concentrating pipeline where government activity signals market readiness.",
    team: "Government Relations & Research",
    leverage: "Build and manage relationships with KKP, Tourism/Creative Economy, BAPPENAS and the Cooperatives/SME ministry to align strategy with public planning.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Sector-Agnostic",
    insight: "Where IIX engages BAPPENAS / GR contacts, advocate for a clearer blue-finance taxonomy to reduce ambiguity for future finance vehicles.",
    team: "Government Relations & Research",
    leverage: "Advocate with BAPPENAS contacts for a clearer blue-finance taxonomy to de-risk future finance vehicles.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Sector-Agnostic",
    insight: "Advocate for infrastructure and connectivity in remote locations.",
    team: "Government Relations & Research",
    leverage: "Advocate with government for infrastructure / connectivity investment in remote coastal areas.",
    category: "Dashboard",
    location: "IBEI Dashboard (Red Status / Intervention Required)"
  },
  {
    theme: "Pollution & watershed exposure",
    sector: "Sector-Agnostic",
    insight: "Some circular-economy / waste-management enterprises are adjacent to the blue economy and could be flagged as blue.",
    team: "Government Relations & Research",
    leverage: "Consider defining qualifying circular-economy / waste-management enterprises within IIX's blue taxonomy where they reduce marine pollution.",
    category: "Dashboard",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Community land rights & coastal access",
    sector: "Tourism",
    insight: "Where IIX engages with local government, ensure coastal-access enforcement is a concrete, monitorable policy to protect the MSME.",
    team: "Government Relations & Research",
    leverage: "Advocate for concrete, monitorable coastal-access enforcement in local-government engagements.",
    category: "Dashboard",
    location: "MFBEI Social Dimension"
  },
  {
    theme: "Future Investment planning",
    sector: "Tourism",
    insight: "Advocate for ITMP in eastern Indonesia geographies and commit future investment there contingent on preset outcomes.",
    team: "Government Relations & Research",
    leverage: "Advocate for ITMP adoption in eastern Indonesia.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "For tourism-linked investees, confirm the destination has (or push for) an Integrated & Sustainable Tourism Development Plan (ITMP) to lower disaster/reputational risk before investment.",
    team: "Government Relations & Research",
    leverage: "Where a destination lacks an ITMP, advocate with the relevant ministry for one as a risk-lowering precondition.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "Advocate for ITMP and MPAs in eastern Indonesia (30%-by-2045) and commit future investment there contingent on preset outcomes.",
    team: "Government Relations & Research",
    leverage: "Advocate for ITMP / MPA designation in eastern Indonesia geographies.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  },
  {
    theme: "MPA management quality (EVIKA)",
    sector: "Tourism",
    insight: "For tourism investees near MPAs, confirm whether ecosystem-service fees are being reinvested in management, since reef health underpins the investee's own revenue base.",
    team: "Government Relations & Research",
    leverage: "Advocate for reinvestment of ecosystem-service fees into MPA management.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension"
  },
  {
    theme: "MPA management quality (EVIKA)",
    sector: "Tourism",
    insight: "Screen prospective investments against an MPA's official EVIKA rating - prioritize gold-rated MPAs with demonstrated management effectiveness, and flag bronze-rated sites for enhanced DD or technical assistance before deployment.",
    team: "Government Relations & Research",
    leverage: "Advocate for government and NGO capacity building and conservation work toward bronze-rated MPA sites to raise them to investable standard.",
    category: "Dashboard",
    location: "Policy - Conservation Dimension"
  },
  // --- SUSTAINABLE FINANCE TEAM (15 records from screenshots) ---
  {
    theme: "Aquatech governance (post-eFishery)",
    sector: "Aquaculture",
    insight: "Given the eFishery governance scandal, apply enhanced due diligence (transparent financials, verified production data) before investing in aquatech platforms.",
    team: "Sustainable Finance",
    leverage: "Proactively communicate enhanced governance safeguards to investors given the sector's reputational risk.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Blue-carbon mangrove restoration",
    sector: "Aquaculture",
    insight: "Flag mangrove-dependent aquaculture investees for restoration co-benefit / carbon-credit structuring.",
    team: "Sustainable Finance",
    leverage: "Collaborate with cooperatives and village-owned enterprises that receive payments for blue carbon services. Design OCF products that combine financing for mangrove and blue carbon restoration with loans for livelihood diversification, allowing investees to use blue carbon revenue for repayment.",
    category: "Dashboard",
    location: "MFBEI Ecology Dimension"
  },
  {
    theme: "Market access",
    sector: "Fisheries",
    insight: "For fisheries MSMEs far from a TPI, evaluate whether a digital-marketplace partnership (Aruna-style) or technical literacy (Fishface catch ID, WhatsApp pre-selling) could substitute for physical market access and improve realized prices.",
    team: "Sustainable Finance",
    leverage: "Consider financing digital-marketplace / logistics partners that extend market access.",
    category: "Dashboard",
    location: "Partners and Pipeline & IBEI - Economy Dimension"
  },
  {
    theme: "MPA spillover (CPUE gains)",
    sector: "Fisheries",
    insight: "Add IIX Values requirements for collecting fish logs and data from loanees to track environmental impact and enable data-sharing / partnership with Marine Affairs and Fisheries (KKP).",
    team: "Sustainable Finance",
    leverage: "Build fish-log / catch-data collection into the reporting requirements for fisheries loanees.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Remote infrastructure & logistics",
    sector: "Fisheries",
    insight: "Look for logistics-tech partners (Fishlog-type) that can extend Orange Climate Fund investee reach without requiring hard-infrastructure investment.",
    team: "Sustainable Finance",
    leverage: "Evaluate logistics-tech partners as portfolio enablers or co-investments.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Nutrition / food-security narrative",
    sector: "Fisheries; Aquaculture",
    insight: "Frame value-added fish/aquaculture products around a nutrition / food-security narrative (SDG 2 and 3) to unlock government and demand-side support.",
    team: "Sustainable Finance",
    leverage: "Use the food-security narrative in investor relations to attract demand-side and government-aligned capital.",
    category: "Dashboard",
    location: "IBEI - Social Dimension"
  },
  {
    theme: "Seasonality & cash-flow structuring",
    sector: "Fisheries; Tourism",
    insight: "Structure debt instruments for capture-fisheries and tourism MSMEs to include a seasonal grace period rather than standard fixed amortization.",
    team: "Sustainable Finance",
    leverage: "Design loan products with seasonal grace periods / flexible amortization for season-dependent revenue.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "IIX / Orange Climate Fund can position as a blended-finance bridge targeting the financing gap, aimed at investors in #BacktoBlue, 1000 Ocean Startups, Together for Ocean, and firms with blue CDP / TCFD targets.",
    team: "Sustainable Finance",
    leverage: "Develop investor relations positioning and OCF structuring that promote IIX as a blue economy investment and a means for companies to achieve CSR targets.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Blended-finance positioning",
    sector: "Sector-Agnostic",
    insight: "Track KUR / LPMUKP business-capital disbursement trends by province/sector as an indicator of where private capital is most additive.",
    team: "Sustainable Finance",
    leverage: "Direct OCF capital toward geographies/sectors where public lending is thin and IIX is most additive.",
    category: "Dashboard",
    location: "Blue Finance"
  },
  {
    theme: "Blue disclosure alignment",
    sector: "Sector-Agnostic",
    insight: "Track alignment of the fund's own reporting metrics with emerging blue disclosure norms (CDP/TCFD/Blue Ocean Strategy) to ease potential future co-financing or regulations.",
    team: "Sustainable Finance",
    leverage: "Align OCF reporting metrics with emerging TCFD/CDP disclosure norms to ease co-financing.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Data gaps & milestone financing",
    sector: "Sector-Agnostic",
    insight: "Use data gaps as a rationale for phased / milestone-based financing structures rather than one-off lump-sum loans.",
    team: "Sustainable Finance",
    leverage: "Structure phased / milestone-based disbursement to manage information risk from data gaps.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Ecosystem-data confidence",
    sector: "Sector-Agnostic",
    insight: "Where ecosystem data is thin, apply wider risk margins to natural-capital-dependent revenue projections (e.g., reef-based tourism, mangrove-linked aquaculture).",
    team: "Sustainable Finance",
    leverage: "Add data-linked IIX Values requirements to loans: investees deliver standardized catch and ecological data (e.g., FishFace; MERMAID/WCS). Closes the data gap and doubles as climate-impact measurement.",
    category: "Dashboard",
    location: "SIKAN / WCS / YKAN"
  },
  {
    theme: "Middleman disintermediation",
    sector: "Sector-Agnostic",
    insight: "Consider platform/tech investments (digital marketplaces) as a portfolio-level lever to unlock pricing transparency for MSMEs.",
    team: "Sustainable Finance",
    leverage: "Evaluate digital-marketplace platform investments as a portfolio-level lever within OCF.",
    category: "Dashboard",
    location: "Partners and Pipeline"
  },
  {
    theme: "Registration & collateral access",
    sector: "Sector-Agnostic",
    insight: "Explore structuring receivables- or purchase-order-based (buyer-backed) financing for MSMEs lacking collateral.",
    team: "Sustainable Finance",
    leverage: "Design receivables / PO-backed financing instruments to serve collateral-poor MSMEs.",
    category: "Dashboard",
    location: ""
  },
  {
    theme: "Infrastructure Readiness / De-risking",
    sector: "Tourism",
    insight: "Advocate for ITMP and MPAs in eastern Indonesia (30%-by-2045) and commit future investment there contingent on preset outcomes.",
    team: "Sustainable Finance",
    leverage: "Structure outcome-contingent future-investment commitments tied to protection milestones.",
    category: "Dashboard",
    location: "Policy - Tourism Dimension"
  }
].map(item => {
  let stage = "General Strategy";
  if (item.team === "Impact Partners") {
    stage = "Sourcing";
  } else if (item.team === "Credit Team") {
    stage = "Due Diligence";
  } else if (item.team === "Sustainable Finance") {
    stage = "Financial Mechanisms";
  } else if (
    item.team === "Government Relations & Research" ||
    item.team === "Data Team" ||
    item.team === "Orange Seal / Index" ||
    item.team === "Strategic Initiatives"
  ) {
    stage = "General Strategy";
  }
  return {
    ...item,
    stage
  };
});

interface NavigationParams {
  tab: 'landing' | 'about' | 'insights' | 'blueprint' | 'financing' | 'barriers' | 'indonesia-index' | 'methodology';
  subTab?: 'hub' | 'advisory' | 'partners';
  framework?: 'mfbei' | 'ibei' | 'iom';
  dimension?: string;
  subdimCategory?: string;
}

interface IIXTeamAdvisoryProps {
  onNavigate?: (params: NavigationParams) => void;
}

export default function IIXTeamAdvisory({ onNavigate }: IIXTeamAdvisoryProps = {}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState('All');
  const [selectedSector, setSelectedSector] = useState('All');
  const [activePlaybookStage, setActivePlaybookStage] = useState('Sourcing');

  const stagesList = ['All', 'Sourcing', 'Due Diligence', 'Financial Mechanisms', 'General Strategy'];

  const sectorsList = ['All', 'Aquaculture', 'Fisheries', 'Tourism'];

  // Filtered dataset
  const filteredData = useMemo(() => {
    return ADVISORY_DATA.filter(item => {
      const matchesSearch = 
        item.theme.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.insight.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.leverage.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.stage.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStage = selectedStage === 'All' || item.stage === selectedStage;
      
      let matchesSector = true;
      if (selectedSector === 'Aquaculture') {
        matchesSector = ['Aquaculture', 'Fisheries; Aquaculture', 'Sector-Agnostic'].includes(item.sector);
      } else if (selectedSector === 'Fisheries') {
        matchesSector = ['Fisheries', 'Fisheries; Aquaculture', 'Fisheries; Tourism', 'Sector-Agnostic', 'Tourism; Fisheries'].includes(item.sector);
      } else if (selectedSector === 'Tourism') {
        matchesSector = ['Tourism', 'Fisheries; Tourism', 'Tourism; Fisheries'].includes(item.sector);
      }

      return matchesSearch && matchesStage && matchesSector;
    });
  }, [searchTerm, selectedStage, selectedSector]);

  // Stage counts
  const stageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ADVISORY_DATA.forEach(d => {
      counts[d.stage] = (counts[d.stage] || 0) + 1;
    });
    return counts;
  }, []);

  const handleLocationClick = (loc: string) => {
    if (!onNavigate) return;
    const lower = loc.toLowerCase();
    
    if (lower.includes('requires msme-specific data')) {
      return;
    }
    
    // Sectoral Blueprint
    if (lower.includes('sectoral blueprint')) {
      onNavigate({ tab: 'blueprint' });
      return;
    }
    
    // Blue Finance
    if (lower.includes('blue finance')) {
      onNavigate({ tab: 'financing' });
      return;
    }
    
    // Partners & Pipeline
    if (lower.includes('partners and pipeline')) {
      if (lower.includes('ibei - economy') || lower.includes('ibei - economy dimension')) {
        onNavigate({ tab: 'indonesia-index', framework: 'ibei', dimension: 'economic', subdimCategory: 'economic' });
      } else if (lower.includes('mfbei economy') || lower.includes('mfbei economy dimension')) {
        onNavigate({ tab: 'indonesia-index', framework: 'mfbei', dimension: 'economic', subdimCategory: 'economy' });
      } else if (lower.includes('mfbei social') || lower.includes('mfbei social dimension')) {
        onNavigate({ tab: 'indonesia-index', framework: 'mfbei', dimension: 'social', subdimCategory: 'social' });
      } else {
        onNavigate({ tab: 'insights', subTab: 'partners' });
      }
      return;
    }
    
    // Blue Economy Index maps
    if (lower.includes('mfbei ecology') || lower.includes('mfbei - ecology')) {
      onNavigate({ tab: 'indonesia-index', framework: 'mfbei', dimension: 'ecology', subdimCategory: 'ecology' });
    } else if (lower.includes('mfbei policy')) {
      onNavigate({ tab: 'indonesia-index', framework: 'mfbei', dimension: 'policy', subdimCategory: 'policy' });
    } else if (lower.includes('mfbei social')) {
      onNavigate({ tab: 'indonesia-index', framework: 'mfbei', dimension: 'social', subdimCategory: 'social' });
    } else if (lower.includes('ibei - economy') || lower.includes('ibei dashboard')) {
      onNavigate({ tab: 'indonesia-index', framework: 'ibei', dimension: 'economic', subdimCategory: 'economic' });
    } else if (lower.includes('ibei - social')) {
      onNavigate({ tab: 'indonesia-index', framework: 'ibei', dimension: 'social', subdimCategory: 'social' });
    } else if (lower.includes('iom - conservation') || lower.includes('conservation dimension')) {
      onNavigate({ tab: 'indonesia-index', framework: 'iom', dimension: 'conservation', subdimCategory: 'conservation' });
    } else if (lower.includes('iom - fisheries')) {
      onNavigate({ tab: 'indonesia-index', framework: 'iom', dimension: 'fisheries', subdimCategory: 'fisheries' });
    } else if (lower.includes('iom - tourism')) {
      onNavigate({ tab: 'indonesia-index', framework: 'iom', dimension: 'tourism', subdimCategory: 'tourism' });
    } else {
      onNavigate({ tab: 'indonesia-index' });
    }
  };

  // Playbooks for specific focus stages
  const playbooks: Record<string, { role: string; focus: string; checklist: string[] }> = {
    'Sourcing': {
      role: 'Sourcing & Pipeline Lead',
      focus: 'Transaction advisory, technical assistance, and robust, high-impact pipeline building for sustainable coastal concessions.',
      checklist: [
        'Partner-led pipeline in underserved geographies. Use capacity-building NGOs and KKP outreach to find an investment-ready pipeline outside Java.',
        'Management planning-based sourcing. Concentrate pipeline where a protective or quality signal already exists, near MPAs and RARE MA+R sites, ITMP/DPSP and gold-EVIKA destinations, WPP zones with finalized harvest strategies.',
        'Geographic diversification strategy. A deliberate tilt beyond Bali/Java into eastern Indonesia, yet concentrating where government activity signals readiness.'
      ]
    },
    'Due Diligence': {
      role: 'Underwriting & Due Diligence Lead',
      focus: 'Rigorous financial, social, and operational due diligence, continuous compliance monitoring, and robust environmental screening.',
      checklist: [
        'Consolidate the blue-economy due diligence and screening framework. Fold the recurring screens into a single standard checklist: MPA proximity, reef-positive, WPP zone, EVIKA rating, ITMP/DPSP, land rights, pollution, and traceability readiness.',
        'Set strict underwriting standards for the aquaculture segments. Enhanced due diligence for Aquatech post-eFishery, feed/biosecurity screening, and wider risk margins where ecosystem data is thin for aquaculture mangrove impact and waste.',
        'Standardize investment-readiness & resilience signals. Assess community readiness, cooperative health, livelihood diversification, and insurance awareness as consistent pre-investment indicators.'
      ]
    },
    'Financial Mechanisms': {
      role: 'Product & Investor Specialist',
      focus: 'Global investor relations, innovative structuring of blended-finance vehicles, and progressive capital deployment schemes.',
      checklist: [
        'Structure flexible, seasonal amortization for capture fisheries and coastal tourism, sizing grace periods and repayment schedules to weather volatility and industry seasonality.',
        'Expand collateral alternatives for asset-light MSMEs. Structure receivables- and purchase-order-backed (buyer-backed) financing, and treat KUSUKA/land-vessel certification as an eligibility signal so that a lack of hard collateral doesn’t exclude otherwise-strong investees.',
        'Embed loan-linked data as an impact measurement. Operationalize the data-covenant model by adding blue-specific indicators to IIX Values (fishers via FishFace, reef tourism via MERMAID/WCS), so data collection scales through the deal itself and doubles as climate-impact evidence.'
      ]
    },
    'General Strategy': {
      role: 'Strategy, Policy, Data & Partnerships Lead',
      focus: 'Steering national policy alignment, managing spatial data, structuring Orange Bond-eligible projects, and coordinating global coalitions.',
      checklist: [
        'Market IIX as the blended-finance bridge to the blue investor networks (#BackToBlue, 1000 Ocean Startups), direct capital to provinces with limited public lending, and align OCF reporting with blue economy norms so we’re refinance- and co-finance-ready.',
        'Government relationship-building for the eastern-Indonesia push. Build and manage the KKP / Tourism & Creative Economy / BAPPENAS / Cooperatives-SME relationships, and channel them into advocacy for ITMP-MPA designation, connectivity, KUSUKA outreach, and cooperative strengthening in the geographies where the most impact can be generated.',
        "Blue-finance thought leadership. Develop and publish IIX's own blue policy insights to position IIX as a thought leader and de-risk every future finance vehicle.",
        "Overlay pipeline project coordinates with MPA boundaries using KKP's Sidak Ekosiem GIS map to systematically verify reef-positive benefits.",
        "Integrate BMKG seasonal forecasts and IPCC climate risk projections into risk-scoring algorithms to safeguard investee operations.",
        "Monitor spatial/sectoral credit allocation data (e.g. KUR and LPMUKP) to locate capital gaps and demonstrate maximum additionality.",
        "Prioritize seafood processing and post-harvest operations for Orange Seal certification, capitalizing on high female employment ratios.",
        "Partner with regional NGOs to screen smallholder women's cooperatives against gender-lens investment criteria.",
        "Structure gender-inclusive debt facilities to finance local capacity building, clean cooking/drying, and financial independence.",
        "Build robust co-investment networks with global blue coalitions like #BackToBlue, 1000 Ocean Startups, and Together for Ocean.",
        "Integrate standard climate-resilience training modules and insurance awareness programs into current advisory curricula.",
        "Formulate long-horizon diversification strategies focusing on high-impact blue biotechnology, seaweed bio-plastics, and marine renewables."
      ]
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-5">
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-indigo-700 uppercase block mb-2">
          IIX Indonesia Playbook
        </span>
        <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight md:text-4xl">
          IIX Indonesia Playbook & Sourcing Matrix
        </h1>
        <p className="text-xs md:text-sm text-slate-500 max-w-3xl leading-relaxed mt-2">
          A stage-by-stage action framework for scaling IIX's blue economy pipeline across Indonesia. Sector insights, unit actions, and data sources to guide IIX's expansion into Indonesia's blue economy.
        </p>
      </div>

      {/* Interactive Playbook Hub */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 shadow-md">
        <div className="flex flex-col lg:flex-row gap-6 items-start justify-between">
          <div className="space-y-3 lg:max-w-md">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 text-[9px] font-mono font-bold uppercase tracking-wider">
              <Sparkles className="h-3 w-3" /> IIX Roles & Playbooks
            </div>
            <h3 className="text-xl font-serif font-light text-slate-100">
              Select Stage
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Click your focus stage below to load the tactical playbook for blue investments.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {Object.keys(playbooks).map((stage) => (
                <button
                  key={stage}
                  onClick={() => {
                    setActivePlaybookStage(stage);
                    setSelectedStage(stage);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    activePlaybookStage === stage
                      ? 'bg-white text-indigo-950 shadow-md scale-[1.02]'
                      : 'bg-white/10 hover:bg-white/20 text-indigo-200'
                  }`}
                >
                  {stage}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full lg:max-w-xl bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">Role focus</span>
                <h4 className="text-base font-serif font-bold text-white">
                  {playbooks[activePlaybookStage].role} ({activePlaybookStage})
                </h4>
              </div>
              <span className="text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">
                Active Checklist
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed border-b border-white/10 pb-3">
              {playbooks[activePlaybookStage].focus}
            </p>

            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">Active Playbook Actions</span>
              <div className="flex flex-col gap-3">
                {/* Primary Action at the Top */}
                {playbooks[activePlaybookStage].checklist.slice(0, 1).map((item) => (
                  <div key={0} className="flex items-start gap-3 p-4 rounded-xl bg-white/10 border border-white/20 hover:bg-white/15 transition-colors">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[11px] font-mono font-bold text-emerald-400 shrink-0 mt-0.5">
                      1
                    </div>
                    <span className="text-sm text-white leading-relaxed font-semibold">{item}</span>
                  </div>
                ))}
                
                {/* Remaining Actions at the Bottom */}
                <div className="flex flex-col gap-3 pl-2 border-l border-white/10 mt-1">
                  {playbooks[activePlaybookStage].checklist.slice(1).map((item, i) => (
                    <div key={i + 1} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="flex items-center justify-center h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-400 shrink-0 mt-0.5">
                        {i + 2}
                      </div>
                      <span className="text-xs text-slate-200 leading-relaxed font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Filterable Advisory Database */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-base font-serif font-bold text-slate-900">Search IIX Indonesia Playbook</h3>
            <p className="text-xs text-slate-400">Filter regional guidelines by theme, sector, or underwriting guidelines.</p>
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search database..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-2 border border-slate-200 bg-slate-50/50 rounded-xl px-3 py-2 text-xs text-slate-500 font-medium shrink-0">
              <Filter className="h-3.5 w-3.5" />
              <span>Sector:</span>
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="bg-transparent border-none outline-none text-slate-800 font-semibold cursor-pointer text-xs"
              >
                {sectorsList.map(sec => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stage Sourcing Pills */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-5">
          <button
            onClick={() => {
              setSelectedStage('All');
            }}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              selectedStage === 'All'
                ? 'bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold'
                : 'bg-white border border-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            All Stages ({ADVISORY_DATA.length})
          </button>
          {stagesList.filter(s => s !== 'All').map((stage) => (
            <button
              key={stage}
              onClick={() => {
                setSelectedStage(stage);
                setActivePlaybookStage(stage);
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedStage === stage
                  ? 'bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold'
                  : 'bg-white border border-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {stage} ({stageCounts[stage] || 0})
            </button>
          ))}
        </div>

        {/* Database List / Table */}
        {filteredData.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50/35">
            <span className="text-xs text-slate-400 font-medium block">
              No matching playbook records found. Try modifying your filters or search keywords.
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 md:-mx-8">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 bg-slate-50/50">
                  <th className="py-3.5 px-6 font-semibold">Theme & Sector</th>
                  <th className="py-3.5 px-4 font-semibold">Core Research Insight</th>
                  <th className="py-3.5 px-4 font-semibold">Stage</th>
                  <th className="py-3.5 px-4 font-semibold">Action</th>
                  <th className="py-3.5 px-6 font-semibold">Data Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                    {/* Theme & Sector */}
                    <td className="py-4 px-6 align-top">
                      <div className="space-y-1 max-w-[200px]">
                        <span className="font-serif font-bold text-xs text-slate-800 leading-tight block">
                          {item.theme}
                        </span>
                        <span className="inline-block text-[9px] font-mono font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                          {item.sector}
                        </span>
                      </div>
                    </td>

                    {/* Core Research Insight */}
                    <td className="py-4 px-4 align-top">
                      <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
                        {item.insight}
                      </p>
                    </td>

                    {/* Stage */}
                    <td className="py-4 px-4 align-top">
                      <span className={`inline-block text-[9.5px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        item.stage === 'Due Diligence' ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' :
                        item.stage === 'Sourcing' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        item.stage === 'Financial Mechanisms' ? 'bg-sky-50 text-sky-700 border border-sky-100' :
                        item.stage === 'General Strategy' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {item.stage}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-4 px-4 align-top">
                      <div className="space-y-1 max-w-sm">
                        <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                          {item.leverage}
                        </p>
                        {item.category && item.category !== 'Underwriting' && (
                          <span className="text-[9px] font-mono text-slate-400 block italic">
                            Type: {item.category}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Data Source */}
                    <td className="py-4 px-6 align-top">
                      {item.location ? (
                        item.location.toLowerCase().includes('requires msme-specific data') ? (
                          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-2 py-1 rounded-md inline-block">
                            {item.location}
                          </span>
                        ) : (
                          <button
                            onClick={() => handleLocationClick(item.location)}
                            className="text-left text-xs font-mono font-semibold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 bg-indigo-50/50 border border-indigo-100/50 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 transition-all cursor-pointer group-hover:border-indigo-200"
                          >
                            <span className="truncate max-w-[180px]">{item.location}</span>
                            <ExternalLink className="h-3 w-3 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                          </button>
                        )
                      ) : (
                        <span className="text-xs font-mono text-slate-400 italic">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
