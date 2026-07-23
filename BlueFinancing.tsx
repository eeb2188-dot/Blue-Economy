import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coins, 
  Landmark, 
  GraduationCap, 
  ShieldCheck, 
  MapPin, 
  Search, 
  ChevronRight, 
  Info, 
  Calendar, 
  Percent, 
  Target, 
  Layers,
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface FinancingMechanism {
  name: string;
  description: string;
  capitalType: string;
  filters: ('Grant' | 'Private' | 'Public' | 'Traditional capital')[];
  lender: string;
  yearStarted: string;
  interestRate: string;
  eligibleSectors: string;
  targetAudience: string;
  locations: string;
}

export default function BlueFinancing() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'Grant' | 'Private' | 'Public' | 'Traditional capital'>('all');
  const [selectedMechanismName, setSelectedMechanismName] = useState<string>('LPMUKP Business Capital Disbursement');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBankKey, setSelectedBankKey] = useState<string>('bri');

  const mechanisms: FinancingMechanism[] = [
    {
      name: 'LPMUKP Business Capital Disbursement',
      description: 'The Marine and Fisheries Business Capital Management Institution (LPMUKP), operating under the Ministry of Marine Affairs and Fisheries (KKP), empowers coastal MSMEs including fishermen, fish farmers, salt farmers, and seafood processors with highly subsidized revolving loans at a low-interest rate of just 3% per year.',
      capitalType: 'Loan',
      filters: ['Public'],
      lender: 'Ministry of Marine Affairs and Fisheries (KKP)',
      yearStarted: '2017',
      interestRate: '3% p.a.',
      eligibleSectors: 'Fishery capture, aquaculture (fish farming), salt production, and seafood processing/marketing',
      targetAudience: 'MSMEs',
      locations: 'North Sumatera, South Sumatera, West Sumatera, Bengkulu, Riau, Riau Islands, Jambi, Lampung, Bangka Belitung Islands, West Kalimantan, East Kalimantan, South Kalimantan, Central Kalimantan, North Kalimantan, Banten, Jakarta, West Java, Central Java, Yogyakarta, East Java, Bali, East Nusa Tenggara, West Nusa Tenggara, Gorontalo, West Sulawesi, Central Sulawesi, North Sulawesi, Southeast Sulawesi, South Sulawesi'
    },
    {
      name: 'BiruFund / BlueFund',
      description: 'A blended finance tool from Yayasan Konservasi Alam Nusantara (YKAN) pairing grants for capacity building and hard infrastructure (fishing gear, farming equipment) with 0%/low-interest working-capital loans repaid after roughly one year. Invests USD 50,000–200,000 per enterprise in "reef-positive" businesses that protect or avoid degrading coral reefs — for example MPA monitors, shrimp hatcheries with strong waste management, or screened snapper/grouper fisheries.',
      capitalType: 'Loan / Grant (Blended)',
      filters: ['Private', 'Grant'],
      lender: 'Yayasan Konservasi Alam Nusantara (YKAN)',
      yearStarted: '2026',
      interestRate: '0% (grant + 0%/low-interest loan blend)',
      eligibleSectors: 'Reef-positive businesses: Fishery capture, aquaculture (shrimp farming)',
      targetAudience: 'MSMEs',
      locations: 'Riau Islands, Bangka-Belitung Islands'
    },
    {
      name: 'Blue Action Fund (BAF)',
      description: 'Non-profit foundation making grants to NGOs to establish, expand, or better manage marine protected areas (MPAs) and OECMs, and to enhance livelihoods in coastal communities in developing countries. Its overall goal is to reduce marine biodiversity loss and improve incomes of coastal fishing communities across Africa, Latin America, and Asia/Pacific. Awards are made only through open calls for proposals.',
      capitalType: 'Grant',
      filters: ['Grant', 'Public'],
      lender: 'German Federal Ministry for Economic Cooperation and Development (BMZ) with KfW Development Bank, Swedish Ministry for Foreign Affairs, Agence Française de Développement (AFD), Norad, and Irish Aid',
      yearStarted: '2016',
      interestRate: 'N/A',
      eligibleSectors: 'MPA governance; sustainable livelihoods; species conservation / sustainable fisheries; habitat conservation and restoration (mangroves, coral reefs, seagrass)',
      targetAudience: 'National and international NGOs',
      locations: 'Global fund (Africa, Latin America, Asia-Pacific). Indonesia exposure is via grantees.'
    },
    {
      name: 'Blue Action Fund (BAF) / Environmental Defense Fund (EDF)',
      description: 'Building climate-resilient MPAs and strengthening small-scale fisheries management in Lampung Province; integrates coastal community livelihoods with marine biodiversity protection.',
      capitalType: 'Grant',
      filters: ['Grant'],
      lender: 'German Federal Ministry for Economic Cooperation and Development (BMZ) with KfW Development Bank, Swedish Ministry for Foreign Affairs, Agence Française de Développement (AFD), Norad, and Irish Aid',
      yearStarted: '2025',
      interestRate: 'N/A',
      eligibleSectors: 'MPA governance; sustainable / small-scale fisheries; coastal livelihoods; climate resilience',
      targetAudience: 'Small-scale coastal fishing communities and local partner NGO',
      locations: 'Lampung Province, Indonesia'
    },
    {
      name: 'Blue Action Fund (BAF) / Coral Triangle Center',
      description: 'Establishing and strengthening MPAs and protecting endangered marine species in the Banda Sea, paired with coastal community engagement.',
      capitalType: 'Grant',
      filters: ['Grant'],
      lender: 'German Federal Ministry for Economic Cooperation and Development (BMZ) with KfW Development Bank, Swedish Ministry for Foreign Affairs, Agence Française de Développement (AFD), Norad, and Irish Aid',
      yearStarted: '2025',
      interestRate: 'N/A',
      eligibleSectors: 'MPA governance; species conservation; habitat conservation; sustainable livelihoods',
      targetAudience: 'Coastal communities and local NGOs',
      locations: 'Banda Sea, Indonesia'
    },
    {
      name: 'Blue Action Fund (BAF)/ Blue Ventures',
      description: 'Safeguarding blue forests (mangroves) and advancing community-led conservation and blue carbon approaches with coastal communities.',
      capitalType: 'Grant',
      filters: ['Grant'],
      lender: 'German Federal Ministry for Economic Cooperation and Development (BMZ) with KfW Development Bank, Swedish Ministry for Foreign Affairs, Agence Française de Développement (AFD), Norad, and Irish Aid',
      yearStarted: '2021',
      interestRate: 'N/A',
      eligibleSectors: 'Habitat conservation & restoration (mangroves); blue carbon; sustainable livelihoods',
      targetAudience: 'Coastal communities',
      locations: 'Nationwide'
    },
    {
      name: 'MCA Indonesia MSME Financing Project',
      description: 'Loan facility for MSMEs that do not rely on real property as collateral, paired with business-capacity training and technical assistance to improve creditworthiness. Explicitly targets barriers faced by women entrepreneurs (e.g., lack of business registration / NPWP needed to access credit).',
      capitalType: 'Loan',
      filters: ['Public'],
      lender: 'Millennium Challenge Account – Indonesia (MCA-Indonesia); funded via US Millennium Challenge Corporation (MCC) Compact',
      yearStarted: '2013',
      interestRate: 'Not publicly disclosed',
      eligibleSectors: 'MSMEs broadly; women-owned enterprises prioritized',
      targetAudience: 'MSMEs',
      locations: 'Nationwide'
    },
    {
      name: 'Blue Finance Facility (Blue Alliance x BNP Paribas)',
      description: 'USD 35m impact-loan (debt) facility providing up-front and early-stage working capital and equipment financing to reef-positive businesses in and around Marine Protected Areas. Blends grants (for MPA management) with impact loans (for the enterprises).',
      capitalType: 'Loan / Grant (Blended)',
      filters: ['Private', 'Grant'],
      lender: 'Blue Alliance (facility manager); anchor funding from BNP Paribas Impact Investment (USD 2.4m initial, up to USD 35m committed Oct 2024)',
      yearStarted: '2024',
      interestRate: 'Not publicly disclosed',
      eligibleSectors: 'Aquaculture, marine ecotourism, sustainable fishing, plastic recycling, mangrove restoration (reef-positive businesses)',
      targetAudience: 'Reef-positive MSMEs / social enterprises operating within or around MPAs',
      locations: 'Maluku Province'
    },
    {
      name: 'Blue Economy Guarantee',
      description: 'Credit-guarantee facility (USD 1m initial) that de-risks lending to marine-based MSMEs by covering partial lender risk, enabling banks to lend to enterprises otherwise deemed too risky; includes targeted outreach and products for women entrepreneurs.',
      capitalType: 'Credit guarantee',
      filters: ['Public', 'Private'],
      lender: 'UNCDF, with UNDP and the Global Fund for Coral Reefs (GFCR); disbursed through a local partner bank',
      yearStarted: 'Pipeline',
      interestRate: 'N/A',
      eligibleSectors: 'Aquaculture, marine ecotourism, sustainable fishing, circular/plastic management, mangrove restoration',
      targetAudience: 'Marine-based MSMEs',
      locations: 'Nationwide (proposed). Indonesia sits in the GFCR pipeline — a replication opportunity to track. Currently active in Papua New Guinea (Women\'s Micro Bank / \'Mama Bank\').'
    },
    {
      name: 'Indonesia Coral Bond',
      description: 'Outcome/conservation bond structured to be issued by the World Bank in which investors agree to forgo some coupon payments; the foregone coupons instead finance coral reef conservation in marine protected areas. A conservation-finance instrument, not MSME lending.',
      capitalType: 'Bond',
      filters: ['Public'],
      lender: 'World Bank (IBRD)',
      yearStarted: '~2025 (proposed / in development)',
      interestRate: 'N/A',
      eligibleSectors: 'Coral reef ecosystems; reef-based tourism & fisheries; coastal resilience',
      targetAudience: 'Government',
      locations: 'Nationwide (proposed). Targets MPAs associated with the World Bank \'Oceans for Prosperity\' programme; structured with IUCN, GEF and BNP Paribas.'
    },
    {
      name: 'Coral Reef Insurance (Gili Matra pilot)',
      description: 'Parametric insurance model that triggers rapid payouts when sea-surface-temperature thresholds (Degree Heating Weeks, via NOAA Coral Reef Watch) are reached; covers emergency response and reef restoration costs rather than insuring the reef itself. Model designed and tested; sustainable premium financing is the next step. Regulation No. 27/2024 supports blended (public/private/tourism) premium funding.',
      capitalType: 'Parametric insurance',
      filters: ['Public', 'Private'],
      lender: 'UNDP with Indonesia\'s Ministry of Marine Affairs & Fisheries; supported by ORRAA via the UK Blue Planet Fund',
      yearStarted: 'Pilot 2026',
      interestRate: 'N/A',
      eligibleSectors: 'Coral reef ecosystems; reef-based tourism & fisheries; coastal resilience',
      targetAudience: 'Government / MPA managers',
      locations: 'Gili Matra, North Lombok'
    },
    {
      name: 'Punggawa-Sawi System (informal)',
      description: 'Traditional patron-client credit system in coastal fisheries: the punggawa (patron / capital owner) supplies boats, gear, and cash loans, while the sawi (fisher) repays through labour and exclusive sale of catch to the patron. An informal safety net that creates structural debt dependency and can incentivise destructive fishing.',
      capitalType: 'Informal credit',
      filters: ['Traditional capital'],
      lender: 'Punggawa: local patrons / boat & capital owners',
      yearStarted: 'Traditional',
      interestRate: 'No stated rate; effectively predatory (repaid through labour and below-market catch prices)',
      eligibleSectors: 'Small-scale / traditional capture fisheries; some aquaculture',
      targetAudience: 'Small-scale fishers (sawi) with little or no access to formal finance',
      locations: 'Nationwide'
    },
    {
      name: 'Tengkulak (informal)',
      description: 'General Indonesian term for a middleman / collector in fisheries and agriculture who provides uncollateralised advances or loans to producers, locking them into exclusive, often unfavourable purchasing agreements (producer must sell catch/harvest to the tengkulak, typically below market price). The dominant informal alternative to formal MSME credit.',
      capitalType: 'Informal credit',
      filters: ['Traditional capital'],
      lender: 'Tengkulak: individual middlemen / collectors / aggregators',
      yearStarted: 'Traditional',
      interestRate: 'No stated rate; effectively predatory (producer must sell below market price)',
      eligibleSectors: 'Fisheries and agriculture value chains',
      targetAudience: 'Small-scale fishers and farmers lacking collateral or formal credit access',
      locations: 'Nationwide'
    },
    {
      name: 'KUR (Kredit Usaha Rakyat)',
      description: 'Government-subsidised MSME credit programme: banks provide 100% of the funds while the government adds an interest subsidy and a credit guarantee, so no extra collateral is required (the financed asset serves as collateral). The KUR Perikanan Rakyat window explicitly covers fisheries and marine, with tiers running Super Micro (<=IDR 10m), Micro (<=IDR 100m), and Small (<=IDR 500m). BRI is the dominant channel.',
      capitalType: 'Loan (Government Subsidized)',
      filters: ['Public', 'Private'],
      lender: 'BRI, BNI, Mandiri, BCA',
      yearStarted: '2007',
      interestRate: '12-14% p.a. for micro credit, 6% for KUR',
      eligibleSectors: 'Fisheries and agriculture value chains and marine tourism',
      targetAudience: 'MSMEs',
      locations: 'East Java, West Java, Southeast Sulawesi, South Sumatera, West Nusa Tenggara, Central Java, South Sulawesi, North Sulawesi (Nationwide)'
    },
    {
      name: 'Fintech (P2P lending platforms)',
      description: 'OJK-licensed peer-to-peer platforms offering fast, collateral-light digital credit that fills a gap where (~5% of lending reaches agriculture and fisheries). Coastal-relevant players include Aruna (partnered with sharia platform ALAMI for fisher working capital), Delos/Alune Aqua, Nusamarin, Crowde, TaniFund, Komunal, and Amartha. Loans are faster and larger than bank MSME credit but interest often runs 2-4x higher. Caution: eFishery is not a usable comparable — a 2024 probe found systematic revenue inflation (~US$600m overstated) and its CEO was sentenced to nine years in April 2026, so treat any eFishery-derived market sizing with skepticism.',
      capitalType: 'Loan (P2P)',
      filters: ['Private'],
      lender: 'OJK-licensed fintech P2P platforms (Aruna+ALAMI, eFishery, Crowde, Delos/Alune, Nusamarin, TaniFund, Komunal, Amartha); capital from retail & institutional lenders/banks',
      yearStarted: '2016',
      interestRate: 'Capped by OJK (max 0.1%/day from 1 Jan 2024, falling to 0.067%/day from 1 Jan 2026; ~24% p.a. equivalent)',
      eligibleSectors: 'MSME working capital across agriculture, aquaculture and trade; supply-chain and invoice financing; sharia-compliant options via ALAMI',
      targetAudience: 'MSMEs and value-chain suppliers without bank-grade collateral. Funding cap IDR 2bn per recipient; up to IDR 5bn for productive funding where the platform\'s NPL is <=5% (POJK 40/2024, SEOJK 19/2025).',
      locations: 'Nationwide. Batumbu/Validus reports disbursement across 27 provinces; Mekar has run fisheries pilots with Bank Indonesia.'
    },
    {
      name: 'Cooperatives (Koperasi / Swamitra)',
      description: 'Member-based savings-and-loan cooperatives (koperasi simpan pinjam) and licensed microfinance institutions, including fisher cooperatives. Most relevant now is the Koperasi Desa/Kelurahan Merah Putih programme (Inpres 9/2025), targeting 80,000 village cooperatives that can each borrow up to IDR 3bn at 6% p.a. over six years; its marine arm, Kampung Nelayan Merah Putih, targets coastal fishing villages (piloted in Biak, Papua). Swamitra is a franchise model that plugs local cooperatives into a partner bank\'s technology and wholesale funding.',
      capitalType: 'Loan',
      filters: ['Traditional capital', 'Public'],
      lender: 'Koperasi (incl. Koperasi Nelayan & Koperasi Merah Putih) and LKMs; funded via member savings + state credit lines (through state banks/BUMD) for Merah Putih coops, PT Bank KB Indonesia Tbk (KB Bank)',
      yearStarted: '2005',
      interestRate: '6% - 20%',
      eligibleSectors: 'Market traders, artisans, farmers or fishers, small traders, and small-industry operators',
      targetAudience: 'MSMEs needing working capital',
      locations: 'Indonesia (nationwide; Koperasi/Kampung Nelayan Merah Putih target coastal villages)'
    },
    {
      name: 'Coastal community groups (arisan / mutual aid)',
      description: 'This is mutual-aid / rotating community finance (arisan-style pooled savings), not a commercial product. Zero nominal interest, tiny tickets, purely local trust-based.',
      capitalType: 'Loan / Mutual Aid',
      filters: ['Traditional capital'],
      lender: 'Community',
      yearStarted: 'Traditional',
      interestRate: '0% (rotating mutual aid; no interest charged)',
      eligibleSectors: 'Fisheries and agriculture value chains and tourism',
      targetAudience: 'MSMEs',
      locations: 'Indonesia (nationwide, incl. coastal fishing communities via Aruna network)'
    },
    {
      name: 'Private banks',
      description: 'Commercial, non-state-owned banks lending to MSMEs at unsubsidised market rates, typically requiring collateral, a trading history, and formal registration (NIB/NPWP) — the three requirements most coastal micro-enterprises fail. Their MSME exposure is driven largely by Bank Indonesia\'s inclusive-financing rule (RPIM, PBI 23/13/2021) and its 30% target. Crucially, RPIM can be met indirectly — by channelling through cooperatives, fintechs, or purchased securities — making that the most realistic private-bank entry point for a blended blue structure.',
      capitalType: 'Loan (commercial, unsubsidised)',
      filters: ['Private'],
      lender: 'BCA, CIMB Niaga, Bank Muamalat, and Bank Artha Graha',
      yearStarted: 'Banks long-established; RPIM regime from 2021 (PBI 23/13/2021)',
      interestRate: 'Market rates (unsubsidised); materially above the 6% KUR ceiling',
      eligibleSectors: 'Sector-agnostic MSME and corporate lending; marine exposure is incidental. Bank Muamalat is sharia-compliant.',
      targetAudience: 'Bankable MSMEs and corporates with collateral, formal registration and a credit history',
      locations: 'Nationwide, but branch networks concentrate in urban and peri-urban areas; coverage is thin in remote island districts'
    },
    {
      name: 'Blue Bond',
      description: 'Sovereign use-of-proceeds thematic bond issued under Indonesia\'s SDG Government Securities Framework (2021), with proceeds ring-fenced for eligible blue expenditure — coastal protection, sustainable fisheries and aquaculture, marine biodiversity, mangrove and coral restoration, and coastal waste management. Indonesia priced the world\'s first publicly offered sovereign blue bond in May 2023 (JPY 20.7bn, ~US$150m), with follow-on tranches in 2024 and 2025. Important framing: this is a sovereign balance-sheet instrument that finances line-ministry budgets and is not on-lent to MSMEs — its value is as an upstream signal of coastal pipeline and a taxonomy precedent (note a blue-washing risk, as POJK 18/2023 does not define what qualifies as blue).',
      capitalType: 'Bond (sovereign, use-of-proceeds)',
      filters: ['Public'],
      lender: 'Government of Indonesia — Ministry of Finance (DJPPR). Framework built with UNDP, HSBC and Crédit Agricole; JBIC anchor investor (2023 tranche)',
      yearStarted: '2023 (framework 2021)',
      interestRate: 'Coupon paid to investors: 1.20% (7-yr) and 1.43% (10-yr) on the 2023 tranche. Not an on-lending rate.',
      eligibleSectors: 'Coastal protection and disaster risk reduction; sustainable fisheries and aquaculture; marine biodiversity conservation; mangrove and coral reef restoration; marine and coastal waste management',
      targetAudience: 'Line ministries and sub-national governments (via the state budget). Buy-side: institutional investors in the Japanese market. Not MSMEs.',
      locations: 'Nationwide — proceeds allocated to line-ministry projects across coastal provinces'
    },
    {
      name: 'Climate budget tagging',
      description: 'A public financial management tool, not a source of capital. Climate Budget Tagging marks individual national-budget (APBN) line items as climate mitigation or adaptation spending, letting the Ministry of Finance measure climate spend and identify the eligible asset pool a use-of-proceeds bond requires. Implemented from 2016 by the Fiscal Policy Agency (BKF) with UNDP, it now spans ~17 line ministries including KKP, with a regional variant (RCBT) at provincial and district level, and directly enables the Green Sukuk and Blue Bond. For IIX, CBT/RCBT data is the best public proxy for where government already directs coastal and marine adaptation spend.',
      capitalType: 'Enabling framework / expenditure tracking (not capital)',
      filters: ['Public'],
      lender: 'Ministry of Finance — Fiscal Policy Agency (BKF); technical support from UNDP',
      yearStarted: '2016 (mitigation); later expanded to adaptation and ~17 line ministries',
      interestRate: 'N/A — not a financing instrument',
      eligibleSectors: 'All tagged climate mitigation and adaptation spend across ~17 line ministries, including KKP (marine and fisheries)',
      targetAudience: 'Line ministries and sub-national governments. Downstream users: Ministry of Finance budget management, thematic bond investors, second-party opinion providers',
      locations: 'Nationwide (national APBN); regional CBT applied at provincial and district level'
    },
    {
      name: 'Blue Bank (exploratory concept)',
      description: 'Concept under exploration by the government (Coordinating Ministry for Maritime Affairs & Investment) for a dedicated institution providing single-focus financing to the marine sector, modelled on Seychelles\' blue bank.',
      capitalType: 'TBD',
      filters: ['Public'],
      lender: 'State-owned banks',
      yearStarted: 'Under discussion',
      interestRate: 'N/A',
      eligibleSectors: 'Marine / blue economy sector broadly',
      targetAudience: 'Marine-sector businesses & projects',
      locations: 'N/A'
    },
    {
      name: 'ADB Infrastructure Improvement for Shrimp Aquaculture Project & Climate Smart Shrimp Fund',
      description: 'The ADB 2022 $93 million Sovereign Loan targets sustainable aquaculture infrastructure across seven provinces. In tandem, Conservation International and Deliberate Capital are building a Climate Smart Shrimp Fund bundling smallholder loans with technical assistance. This combined initiative helps the Ministry of Marine Affairs and Fisheries introduce sustainable shrimp aquaculture to boost the productivity, quality, profitability, and environmental sustainability of smallholders\' shrimp farming in the provinces of Bali, Banten, Central Java, East Java, Lampung, Nangroe Aceh Darussalam, and South Sulawesi, supporting ~35,000 smallholders, including 7,000 women.',
      capitalType: 'Sovereign Loan',
      filters: ['Public', 'Private'],
      lender: 'Asian Development Bank (ADB) & Conservation International & Deliberate Capital',
      yearStarted: '2022',
      interestRate: 'Subsidized loan / Blended fund',
      eligibleSectors: 'Sustainable shrimp aquaculture',
      targetAudience: 'Ministry of Marine Affairs and Fisheries (KKP)',
      locations: 'Bali, Banten, Central Java, East Java, Lampung, Nangroe Aceh Darussalam, and South Sulawesi'
    },
    {
      name: 'LAUTRA (Oceans for Prosperity Project)',
      description: 'A US$210 million project approved in March 2023, funded by the World Bank (US$200m IBRD), PROBLUE (US$5m grant), and the Government of Canada (US$5m). Component 2 ("Expanding Economic Opportunities in and around Marine Protected Areas") totals US$86.5 million, covering coastal infrastructure investment plus intermediary financing for MSMEs, ecotourism information centers in Savu Sea and Raja Ampat, guide vocational training, business plan development, and feasibility assessments for community-based marine wildlife tourism. Component 3 on sustainable financing is allocated US$4.5 million. Flagged for IIX write-up: As of the December 2024 ISR (Implementation Status & Results Report), overall implementation progress was rated Moderately Unsatisfactory, and MMAF only accessed IBRD loan funding in August 2024 after 15 months of budget restriction by the Ministry of Finance — highlighting live disbursement friction.',
      capitalType: 'Sovereign Loan & Grant',
      filters: ['Public', 'Grant'],
      lender: 'World Bank (IBRD US$200m), PROBLUE Grant (US$5m), Government of Canada (US$5m) via Ministry of Marine Affairs and Fisheries (MMAF)',
      yearStarted: '2023',
      interestRate: 'Sovereign Loan / Grant',
      eligibleSectors: 'MPA coastal infrastructure, MSME intermediary financing, marine ecotourism centers, guide vocational training, wildlife tourism business plans',
      targetAudience: 'MMAF, coastal MSMEs, and local communities in MPAs',
      locations: 'Savu Sea (East Nusa Tenggara), Raja Ampat (Southwest Papua), and priority national Marine Protected Areas'
    }
  ];

  // Memoized filtered mechanisms based on category filter and search input
  const filteredMechanisms = useMemo(() => {
    return mechanisms.filter(m => {
      const matchesCategory = selectedFilter === 'all' || m.filters.includes(selectedFilter);
      const matchesSearch = searchQuery === '' || 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.capitalType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.lender.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedFilter, searchQuery]);

  // Current selection details
  const currentMechanism = useMemo(() => {
    const found = mechanisms.find(m => m.name === selectedMechanismName);
    if (found && filteredMechanisms.some(m => m.name === found.name)) {
      return found;
    }
    return filteredMechanisms[0] || mechanisms[0];
  }, [selectedMechanismName, filteredMechanisms]);

  // Handle clicking on type chip (Grant, Private, Public, Traditional capital)
  const handleFilterClick = (filter: 'all' | 'Grant' | 'Private' | 'Public' | 'Traditional capital') => {
    setSelectedFilter(filter);
    // Find first mechanism under this filter to auto-select
    const matching = mechanisms.filter(m => filter === 'all' || m.filters.includes(filter));
    if (matching.length > 0) {
      setSelectedMechanismName(matching[0].name);
    }
  };

  const getFilterIcon = (filterName: string) => {
    switch (filterName) {
      case 'Grant':
        return <GraduationCap className="h-4 w-4" />;
      case 'Private':
        return <Coins className="h-4 w-4" />;
      case 'Public':
        return <Landmark className="h-4 w-4" />;
      case 'Traditional capital':
        return <ShieldCheck className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-1">
      {/* Top Section Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <span className="text-[10px] font-bold uppercase text-sky-600 tracking-[0.2em] block">Capital Architecture</span>
        <h1 className="text-3xl md:text-4xl font-light text-slate-800 leading-tight">
          Blue Financing <span className="font-serif italic text-sky-700">Mechanisms</span>
        </h1>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-3xl">
          An interactive catalog profiling the {mechanisms.length} primary public, private, philanthropic, and traditional coastal finance instruments active or in development within the Indonesian archipelagic ecosystem. Use the filters and table below to examine individual structural parameters.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Area: Filter Controls & Interactive Table (cols 1 to 7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filters & Search Row */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">Filter Capital Classification</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Capital' },
                  { id: 'Grant', label: 'Grant' },
                  { id: 'Private', label: 'Private' },
                  { id: 'Public', label: 'Public' },
                  { id: 'Traditional capital', label: 'Traditional Capital' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleFilterClick(item.id as any)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all border ${
                      selectedFilter === item.id
                        ? 'bg-sky-950 text-white border-sky-950 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.id !== 'all' && getFilterIcon(item.id)}
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Search by name, lender, description, or instrument type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-600 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Interactive Table Container */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="px-5 py-4 border-b border-slate-150 bg-slate-50/70 flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">Mechanisms List</h3>
                <p className="text-[10px] text-slate-400 font-mono">Found {filteredMechanisms.length} matching mechanisms</p>
              </div>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] font-bold text-sky-700 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>

            <div className="overflow-x-auto max-h-[580px] overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 w-2/3">Name</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Capital Type</th>
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMechanisms.length > 0 ? (
                    filteredMechanisms.map((mech) => {
                      const isSelected = currentMechanism?.name === mech.name;
                      return (
                        <tr
                          key={mech.name}
                          onClick={() => setSelectedMechanismName(mech.name)}
                          className={`cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-sky-50/60 font-medium border-l-4 border-l-sky-700' 
                              : 'hover:bg-slate-50/70 border-l-4 border-l-transparent'
                          }`}
                        >
                          <td className="px-5 py-3.5">
                            <div className="space-y-1">
                              <span className="text-xs text-slate-800 font-semibold block">{mech.name}</span>
                              <span className="text-[10px] text-slate-400 font-mono line-clamp-1">{mech.lender}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="text-[10px] font-semibold px-2 py-1 rounded bg-slate-100 text-slate-600 inline-block capitalize font-sans">
                              {mech.capitalType}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <button
                              className={`p-1.5 rounded-lg transition-colors ${
                                isSelected ? 'bg-sky-900 text-white' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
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
                      <td colSpan={3} className="px-5 py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center gap-2">
                          <AlertCircle className="h-8 w-8 text-slate-300" />
                          <span className="text-xs">No active financing mechanisms match your search or filter parameters.</span>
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
        <div id="blue-financing-explainer-panel" className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {currentMechanism ? (
              <motion.div
                key={currentMechanism.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl border-2 border-slate-950 shadow-sm overflow-hidden"
              >
                {/* Panel Header */}
                <div className="bg-sky-950 text-white p-6 space-y-3 relative">
                  <div className="absolute top-4 right-4 bg-sky-800/60 text-sky-200 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-sky-700/50">
                    Est. {currentMechanism.yearStarted}
                  </div>
                  
                  <span className="text-[9px] font-bold uppercase tracking-widest text-sky-400 block font-mono">
                    Active Capital Profile
                  </span>
                  
                  <h2 className="text-xl font-serif font-bold text-white tracking-tight leading-snug">
                    {currentMechanism.name}
                  </h2>
                  
                  <p className="text-[11px] text-slate-300 leading-relaxed font-light">
                    {currentMechanism.lender}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-6">
                  
                  {/* Summary / Description */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase text-sky-700 tracking-wider block">Summary & Mechanism Overview</span>
                    <p className="text-xs text-slate-650 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 font-sans">
                      {currentMechanism.description}
                    </p>
                  </div>

                  {/* Structured Parameters */}
                  <div className="space-y-4 pt-2 border-t border-slate-100">
                    
                    {/* Capital Type */}
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-700 shrink-0 mt-0.5">
                        <Coins className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">Capital Type</span>
                        <span className="text-xs font-semibold text-slate-800 font-sans">
                          {currentMechanism.capitalType}
                        </span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {currentMechanism.filters.map(f => (
                            <span key={f} className="text-[8px] uppercase tracking-wider font-bold bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded border border-sky-100">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Interest Rate */}
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-sky-50 rounded-lg text-sky-700 shrink-0 mt-0.5">
                        <Percent className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">Lender Interest Rate</span>
                        <span className="text-xs font-medium text-slate-850 bg-slate-50/70 border border-slate-100 px-2 py-1 rounded-md inline-block">
                          {currentMechanism.interestRate}
                        </span>
                      </div>
                    </div>

                    {/* Eligibility & Target Audience */}
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-amber-50 rounded-lg text-amber-700 shrink-0 mt-0.5">
                        <Target className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">Eligibility / Target Audience</span>
                        <div className="text-xs font-semibold text-slate-800 font-sans">
                          {currentMechanism.targetAudience}
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                          <span className="font-semibold text-slate-700">Eligible Sectors: </span>
                          {currentMechanism.eligibleSectors}
                        </p>
                      </div>
                    </div>

                    {/* Known Locations */}
                    <div className="flex items-start gap-3">
                      <div className="p-1.5 bg-red-50 rounded-lg text-red-700 shrink-0 mt-0.5">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">Known Locations of the Mechanism</span>
                        <p className="text-xs font-medium text-slate-700 leading-relaxed font-sans bg-slate-50/80 p-3 rounded-xl border border-slate-100 max-h-[140px] overflow-y-auto">
                          {currentMechanism.locations}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Bank Physical Collateral Profile (Specific to KUR) */}
                  {currentMechanism.name === 'KUR (Kredit Usaha Rakyat)' && (
                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-sky-700 tracking-wider block">
                          Physical Collateral for MSME Loans (CPI 2022)
                        </span>
                        <span className="text-[9px] bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-mono">
                          Figure 3.3
                        </span>
                      </div>

                      {/* Bank Tab Buttons with Brands */}
                      <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 rounded-xl">
                        {[
                          { id: 'bri', label: 'BRI', color: 'text-blue-600', activeBg: 'bg-blue-600 text-white' },
                          { id: 'bni', label: 'BNI', color: 'text-orange-600', activeBg: 'bg-orange-500 text-white' },
                          { id: 'mandiri', label: 'Mandiri', color: 'text-amber-600', activeBg: 'bg-amber-500 text-white font-serif' },
                          { id: 'bca', label: 'BCA', color: 'text-sky-700', activeBg: 'bg-sky-700 text-white' }
                        ].map(bank => (
                          <button
                            key={bank.id}
                            onClick={() => setSelectedBankKey(bank.id)}
                            className={`px-1 py-2 text-[11px] font-bold rounded-lg text-center transition-all cursor-pointer ${
                              selectedBankKey === bank.id
                                ? bank.activeBg + ' shadow-3xs scale-102'
                                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {bank.label}
                          </button>
                        ))}
                      </div>

                      {/* Selected Bank details */}
                      <div className="bg-slate-50/50 rounded-2xl border border-slate-150 p-4.5 space-y-3.5 transition-all">
                        {/* Bank specific row */}
                        {(() => {
                          const bank = [
                            {
                              id: 'bri',
                              name: 'Kredit Usaha Rakyat BRI, Kredit Mikro BRI',
                              fullName: 'Bank Rakyat Indonesia',
                              collateral: 'Can be less than loan amount',
                              amount: 'IDR 10 Mn–500 M',
                              themeColor: 'text-blue-600'
                            },
                            {
                              id: 'bni',
                              name: 'Kredit Usaha Rakyat BNI',
                              fullName: 'Bank Negara Indonesia',
                              collateral: 'Value of collateral has to match loan amount',
                              amount: 'Max IDR 500 M',
                              themeColor: 'text-orange-600'
                            },
                            {
                              id: 'mandiri',
                              name: 'Kredit Usaha Rakyat Mandiri',
                              fullName: 'Bank Mandiri',
                              collateral: 'Value of collateral has to match loan amount',
                              amount: 'Max IDR 500 M',
                              themeColor: 'text-amber-500'
                            },
                            {
                              id: 'bca',
                              name: 'Kredit Usaha Rakyat BCA',
                              fullName: 'Bank Central Asia',
                              collateral: 'Value of collateral has to match loan amount',
                              amount: 'IDR 10 M–500 M',
                              themeColor: 'text-sky-700'
                            }
                          ].find(b => b.id === selectedBankKey);

                          if (!bank) return null;

                          return (
                            <div className="space-y-3">
                              {/* Title & Bank Name */}
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${bank.themeColor}`}>
                                    {bank.fullName}
                                  </span>
                                  <h4 className="text-[12.5px] font-bold text-slate-800 font-serif leading-snug">
                                    {bank.name}
                                  </h4>
                                </div>
                              </div>

                              {/* Parameters Grid */}
                              <div className="grid grid-cols-2 gap-3.5 pt-1">
                                <div className="bg-white p-3 rounded-xl border border-slate-150 shadow-3xs">
                                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                                    Loan Amount
                                  </span>
                                  <span className="text-xs font-bold text-slate-800 block mt-0.5 font-sans">
                                    {bank.amount}
                                  </span>
                                </div>

                                <div className="bg-white p-3 rounded-xl border border-slate-150 shadow-3xs">
                                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
                                    Collateral Amount
                                  </span>
                                  <span className="text-xs font-semibold text-slate-800 block mt-0.5 font-sans leading-tight">
                                    {bank.collateral}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Shared Requirements in clean UI */}
                        <div className="border-t border-slate-200/75 pt-3.5 space-y-3">
                          {/* Collateral required */}
                          <div className="space-y-1">
                            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                              Collateral Required (All Banks)
                            </span>
                            <ul className="text-[11px] text-slate-650 space-y-1.5 leading-relaxed font-sans font-medium pl-3 list-disc">
                              <li>The business receivable used as collateral, although other collaterals (land/building or kiosk/car or motorbikes/machinery) might be used.</li>
                              <li>Guarantors are sometimes needed (guarantors need to have collaterals themselves).</li>
                            </ul>
                          </div>

                          {/* Credit History */}
                          <div className="space-y-1">
                            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                              Credit History
                            </span>
                            <p className="text-[11px] text-slate-650 leading-relaxed font-sans font-medium bg-white p-2.5 rounded-xl border border-slate-150">
                              Uses <strong className="font-semibold text-slate-800">BI checking</strong>, expecting a perfect payment history for 2 years and a minimum of 6 months of profitable business.
                            </p>
                          </div>

                          {/* Interest Rates */}
                          <div className="space-y-1">
                            <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 font-mono block">
                              Interest Rates
                            </span>
                            <p className="text-[11px] text-slate-650 leading-relaxed font-sans font-medium bg-white p-2.5 rounded-xl border border-slate-150">
                              <strong className="font-semibold text-slate-800">12–14% p.a.</strong> for micro credit, <strong className="font-semibold text-slate-800">6%</strong> for KUR.
                            </p>
                          </div>
                        </div>

                        {/* Footnote */}
                        <div className="text-[9.5px] text-slate-400 italic leading-snug border-t border-slate-150 pt-2 flex justify-between">
                          <span>Source: Climate Policy Initiative, 2022</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Impact Note */}
                  <div className="bg-sky-50 p-3 rounded-xl border border-sky-100 flex gap-2 items-start text-[10.5px] text-sky-850 leading-relaxed">
                    <Info className="h-4 w-4 text-sky-700 shrink-0 mt-0.5" />
                    <span>
                      This profile is maintained under the <strong className="font-semibold">IIX Summer Research Blueprint</strong> to study blue-washing risks and coordinate catalytic Orange Bond integrations in Indonesia.
                    </span>
                  </div>

                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-slate-400">
                <AlertCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs">Select a mechanism from the table to view its comprehensive explainer.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
