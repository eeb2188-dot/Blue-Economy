import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Scale, 
  TrendingUp, 
  FileCheck, 
  Coins, 
  Users, 
  Info, 
  BookOpen, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

interface TransitionRiskDetail {
  id: string;
  title: string;
  category: string;
  hazardLevel: 'High' | 'Medium' | 'Low';
  description: string;
  impactOnWomen: string;
  localContext: string;
  financialRecommendation: string;
  hoverInfo: string;
}

const transitionRisksData: TransitionRiskDetail[] = [
  {
    id: 'tr_esg_standards',
    title: 'EU and US ESG Import Traceability',
    category: 'Market & Trade Policy',
    hazardLevel: 'High',
    description: 'International markets are implementing strict supply chain ESG traceability regulations (such as EUDR). Importers must verify that marine goods do not contribute to coastal mangrove deforestation, biodiversity loss, or labor exploitation.',
    impactOnWomen: 'Since women perform 80% of post-harvest sorting and drying in informal settings, their undocumented labor can lead to compliance audits marking the supply chains as unverified, blocking access to premium buyers.',
    localContext: 'Directly impacts seaweed drying cooperatives in South Sulawesi and dried fish processors in West Java who lack formal employment contracts.',
    financialRecommendation: 'Project a recurring 3.5% annual compliance Opex budget to hire local female auditors and purchase mobile-based traceability logging software.',
    hoverInfo: 'Unregistered informal coastal MSMEs represent over 85% of Indonesia\'s post-harvest blue workforce. Failing to map these actors results in export exclusion.'
  },
  {
    id: 'tr_marine_zoning',
    title: 'Marine Conservation Area (MCA) Zoning',
    category: 'Regulatory Compliance',
    hazardLevel: 'High',
    description: 'National and regional spatial zoning laws are expanding Marine Protected Areas (MPAs). This limits traditional nearshore seaweed rope locations and restricts artisanal drag-net fisheries to deeper, offshore municipal waters.',
    impactOnWomen: 'Requires seaweed farmers (mostly women) to relocate lines to deeper waters, which requires heavier physical anchors and vessel transportation that women frequently lack access to.',
    localContext: 'Highly active in Bunaken (North Sulawesi) and Raja Ampat (West Papua) where zoning disputes often disrupt community cooperative boundaries.',
    financialRecommendation: 'Model a 12% temporary decrease in seaweed harvest volume in Year 1 to account for relocation downtime, and offset with a $1,500 anchor system Capex.',
    hoverInfo: 'Zoning ensures reef restoration but can isolate traditional shoreline communities without formal consulting pathways.'
  },
  {
    id: 'tr_gender_capital',
    title: 'Gender-Aligned Climate Capital Shifts',
    category: 'Financing & Capital',
    hazardLevel: 'Medium',
    description: 'Multilateral climate funds (including IIX\'s Orange Climate Fund and GCF) are transitioning to a strict Gender-Lens Investing (GLI) framework. Non-inclusive enterprises will face higher borrowing premiums or flat rejection.',
    impactOnWomen: 'MSMEs that cannot provide auditable records of women\'s wage equity, cooperative ownership, or direct financial access will fail to qualify for low-interest concessionary capital.',
    localContext: 'Particularly challenging for small family businesses in Madura and Lombok where women handle the cash reserves but men hold the formal land titles.',
    financialRecommendation: 'Maintain a dedicated female bookkeeping sub-contractor ($150/quarter) to generate auditable records, saving an estimated 4.5% in capital interest premiums.',
    hoverInfo: 'Concessionary interest rates can drop from 12% down to 4.5% if the enterprise achieves verified Orange Seal or gender-lens status.'
  },
  {
    id: 'tr_sanitation_perms',
    title: 'Food-Grade Sanitary Certifications',
    category: 'Regulatory Compliance',
    hazardLevel: 'Medium',
    description: 'Government agencies are tightening health and safety compliance for exported dried and cured fish products. Traditional open-air sun drying on wooden beach tables is being phased out in favor of steel-grid sanitary facilities.',
    impactOnWomen: 'Informal dried fish cottage operations (85% female-operated) face immediate regulatory shutdown or heavy fines if unable to acquire formal kitchen permits and stainless steel equipment.',
    localContext: 'Mainly impacts salted-fish processors along the northern coast of Java (Pantura) and Lombok islands.',
    financialRecommendation: 'Budget a $2,200 capital upgrade item in Year 2 for raised greenhouse drying tunnels to meet BPOM sanitation codes and double wholesale price yields.',
    hoverInfo: 'Transitioning to steel drying platforms reduces dust and mold contamination, qualifying the product for premium supermarket sales.'
  },
  {
    id: 'tr_coop_reform',
    title: 'Cooperatives Legal Formalization',
    category: 'Market & Trade Policy',
    hazardLevel: 'Medium',
    description: 'Government mandates require informal community saving groups (Arisans) to register as formal Cooperatives to receive direct state equipment grants, solar ice makers, or subsidies.',
    impactOnWomen: 'Many women lack formal identification, individual tax numbers (NPWP), or legal land titles required to register as formal cooperative board directors under Indonesian commercial laws.',
    localContext: 'Prevents informal crab-fattening networks in the Berau Delta from accessing subsidized mangrove pens and municipal nursery stock.',
    financialRecommendation: 'Allocate $250 in Year 1 for administrative legal filing fees, notary costs, and female-led registration workshops to unlock municipal grants.',
    hoverInfo: 'Formalized cooperatives qualify for 0% interest state credit lines and are protected under collective maritime liability insurances.'
  },
  {
    id: 'tr_eco_tax',
    title: 'Municipal Plastic & Carbon Levies',
    category: 'Regulatory Compliance',
    hazardLevel: 'Low',
    description: 'New environmental levies target non-biodegradable aquaculture plastics, including nylon seaweed ropes and plastic floatation barrels. Municipalities are subsidizing natural coconut-husk and bamboo alternatives.',
    impactOnWomen: 'Creates short-term supply chain friction as cooperatives transition away from cheap, durable single-use plastics to biodegradable materials which require more frequent labor-intensive cleaning.',
    localContext: 'Slowly expanding in tourist-facing corridors like Lombok and Riau Islands Province to reduce visible plastic pollution.',
    financialRecommendation: 'Factor in a 5% increase in annual rope and float consumable budgets, but reduce forecasted municipal waste management taxes by 10%.',
    hoverInfo: 'Phasing out nylon prevents microplastic shedding into crab and seaweed farms, securing long-term organic export premiums.'
  }
];

function InfoTooltip({ text }: { text: string }) {
  return (
    <div className="relative group inline-block ml-1.5 align-middle">
      <span className="text-slate-400 hover:text-sky-600 transition-colors cursor-help inline-flex items-center">
        <Info className="h-3.5 w-3.5" />
      </span>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-slate-900 text-slate-100 text-[10px] p-2.5 rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50 leading-relaxed font-sans normal-case">
        {text}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
      </div>
    </div>
  );
}

export default function TransitionalRisks() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Regulatory Compliance', 'Market & Trade Policy', 'Financing & Capital'];

  const filteredRisks = selectedCategory === 'All' 
    ? transitionRisksData 
    : transitionRisksData.filter(r => r.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Title Block */}
      <div className="space-y-4">
        <span className="text-[10px] font-bold uppercase text-orange-600 tracking-[0.2em] block">Policy, Compliance & Market Shifts</span>
        <h1 className="text-3xl md:text-4xl font-light text-slate-800 leading-tight">
          Transitional <span className="font-serif italic text-orange-600">Risks</span>
        </h1>
        <p className="text-slate-500 text-xs max-w-3xl leading-relaxed font-sans">
          Analyzing the financial, regulatory, and socio-economic hazards that arise during the shift toward a low-carbon, highly regulated, and gender-inclusive maritime economy. Unlike physical climate events, transition risks stem from changing legal frameworks, export standards, and impact capital requirements.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-200">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
              selectedCategory === cat 
                ? 'bg-orange-550 text-white shadow-xs' 
                : 'text-slate-600 hover:text-orange-600 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Transition Risks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredRisks.map((risk) => (
          <motion.div
            key={risk.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-xxs space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold font-mono text-orange-600 uppercase tracking-widest block">
                    {risk.category}
                  </span>
                  <h3 className="text-lg font-serif font-semibold text-slate-900 flex items-center">
                    {risk.title}
                    <InfoTooltip text={risk.hoverInfo} />
                  </h3>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                  risk.hazardLevel === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                  risk.hazardLevel === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                  'bg-emerald-50 text-emerald-700 border border-emerald-100'
                }`}>
                  {risk.hazardLevel} Hazard
                </span>
              </div>

              {/* Description & Impact block */}
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">1. Global Regulatory Shift</span>
                  <p className="text-slate-600 leading-relaxed font-sans">{risk.description}</p>
                </div>

                <div className="p-3.5 bg-orange-50/40 rounded-xl border border-orange-100/50 space-y-1">
                  <span className="text-[10px] font-bold text-orange-850 uppercase tracking-wider block flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-orange-600 shrink-0" /> Gender Vulnerability Impact
                  </span>
                  <p className="text-slate-600 leading-relaxed font-sans text-[11px]">{risk.impactOnWomen}</p>
                </div>

                <div className="space-y-1 text-slate-500">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Local Hotspots Context</span>
                  <p className="italic text-[11px] font-serif leading-relaxed">{risk.localContext}</p>
                </div>
              </div>
            </div>

            {/* Financial Recommendations Section */}
            <div className="pt-4 border-t border-slate-100 mt-6 space-y-2">
              <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-widest flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-sky-600 shrink-0" /> Financial Projection Advice
              </span>
              <p className="text-[11px] text-slate-600 leading-normal bg-sky-50/50 p-3 rounded-xl border border-sky-100/50">
                {risk.financialRecommendation}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to action for Orange Movement Alignment */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 border-4 border-slate-950 space-y-6 shadow-sm">
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono uppercase text-orange-400 tracking-[0.2em] block">FINANCIAL PROJECTIONS MODEL</span>
          <h3 className="text-xl md:text-2xl font-light font-serif">
            Integrating Transitional Risks into <span className="text-orange-400 italic">Financial Forecasts</span>
          </h3>
          <p className="text-xs text-slate-350 leading-relaxed font-sans">
            To qualify for competitive interest rates under global gender-climate initiatives, smallholder operations must adjust their income statements and balance sheets to reflect compliance contingencies. Proper accounting prevents sudden regulatory fines, blocks supply chain exclusion, and provides verifiable data to Orange Seal auditors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="h-9 w-9 rounded-xl bg-orange-950 text-orange-400 border border-orange-850 flex items-center justify-center font-bold text-sm">
              %
            </div>
            <h4 className="font-serif font-bold text-slate-100 text-sm">Discount Rates</h4>
            <p className="text-[11px] text-slate-400 leading-normal font-sans">
              Apply a 2.5% buffer discount to projected wholesale prices in financial statements if the cooperative lacks formal organic certifications.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="h-9 w-9 rounded-xl bg-sky-950 text-sky-400 border border-sky-900 flex items-center justify-center font-bold text-sm">
              Cpx
            </div>
            <h4 className="font-serif font-bold text-slate-100 text-sm">Zoning Capex Reserves</h4>
            <p className="text-[11px] text-slate-400 leading-normal font-sans">
              Incorporate a Year 1 structural maintenance contingency of $1,200 to fund deeper-water mooring adjustments required by marine conservation codes.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
            <div className="h-9 w-9 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-900 flex items-center justify-center font-bold text-sm">
              Tax
            </div>
            <h4 className="font-serif font-bold text-slate-100 text-sm">Auditing Reserves</h4>
            <p className="text-[11px] text-slate-400 leading-normal font-sans">
              Budget a flat $150 quarterly professional service cost to secure certified local accountants, lowering loan pricing metrics by up to 350 bps.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
