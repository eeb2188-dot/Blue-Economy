import { motion } from 'motion/react';
import { BookOpen, Users, FileText, Database, Cpu, ExternalLink, Quote, FileSpreadsheet, ShieldAlert, Languages } from 'lucide-react';

export default function ResearchMethodology() {
  const references = [
    {
      citation: "Bank Indonesia & Joint Secretariat for Accelerating Tourism Sector Development. (2024). Accelerating quality tourism development for sustainable growth: Insight report 2024. Bank Indonesia.",
      url: "https://www.bi.go.id/en/bi-institute/publikasi/Documents/Insight-Report-2024-Accelerating-Quality-Tourism.pdf"
    },
    {
      citation: "Can, C. K., & Dartanto, T. (2023). Developing the blue economy in Indonesia (ERIA Policy Brief No. 2023-05). Economic Research Institute for ASEAN and East Asia.",
      url: "https://www.eria.org/uploads/Developing-the-Blue-Economy-in-Indonesia.pdf"
    },
    {
      citation: "Climate Policy Initiative. (2022). Indonesia blue finance landscape.",
      url: "https://www.climatepolicyinitiative.org/wp-content/uploads/2022/06/Indonesia-Blue-Finance-Landscape-Final.pdf"
    },
    {
      citation: "Environmental Justice Atlas. (2021, October 14). Fisherwomen's (perempuan nelayan) struggle for their recognition and rights, Indonesia.",
      url: "https://ejatlas.org/conflict/recognition-of-fisherwomen-perempuan-nelayan-in-indonesia"
    },
    {
      citation: "Food and Agriculture Organization of the United Nations. (2023). Mapping women's small-scale fisheries organizations in Indonesia: Results from assessing current capacities, gaps and opportunities to strengthen women's organizations in the sector. FAO.",
      url: "https://openknowledge.fao.org/server/api/core/bitstreams/8b36bdc5-f2c8-41fa-b3f5-69cd1ddc671d/content"
    },
    {
      citation: "Jumri, Mujanah, S., & Halik, A. (2025). The collaborative role of MSMEs and the blue economy in achieving sustainable development in coastal areas of East Kalimantan. International Journal of Education and Social Science, 6(2)."
    },
    {
      citation: "Ministry of Marine Affairs and Fisheries. (n.d.). Capture fisheries production statistics [Data portal]. Retrieved July 13, 2026, from https://portaldata.kkp.go.id/portals/data-statistik/prod-ikan/tbl-dinamis",
      url: "https://portaldata.kkp.go.id/portals/data-statistik/prod-ikan/tbl-dinamis"
    },
    {
      citation: "Ministry of Marine Affairs and Fisheries. (n.d.). SIDAKO: Marine and fisheries data system [Data portal]. Retrieved July 13, 2026, from https://sidako.kkp.go.id/sidako/index",
      url: "https://sidako.kkp.go.id/sidako/index"
    },
    {
      citation: "Ministry of Marine Affairs and Fisheries. (2025). Release of marine affairs and fisheries data: Quarter I 2025 [Rilis data kelautan dan perikanan triwulan I 2025].",
      url: "https://ppid.kkp.go.id/media/uploads/document_information_public/Rilis_Data_Kelautan_dan_Perikanan_Triwulan_I__2025.pdf"
    },
    {
      citation: "Ministry of National Development Planning (Bappenas). (2021). Blue economy development framework for Indonesia's economic transformation. Bappenas.",
      url: "https://perpustakaan.bappenas.go.id/e-library/file_upload/koleksi/dokumenbappenas/file/Blue%20Economy%20Development%20Framework%20for%20Indonesias%20Economic%20Transformation.pdf"
    },
    {
      citation: "Ministry of National Development Planning (Bappenas). (2024). Indonesia blue economy roadmap (2nd ed.). Bappenas.",
      url: "https://perpustakaan.bappenas.go.id/e-library/file_upload/koleksi/dokumenbappenas/konten/Upload%20Terbaru/EBOOK%20ENG%2017102024_Indonesia%20Blue%20Economy%20Roadmap-2nd%20Edition.pdf"
    },
    {
      citation: "Ministry of Tourism. (2022, July 11). The 5 super priority locations [Video]. YouTube.",
      url: "https://www.youtube.com/watch?v=iRRO04-znus"
    },
    {
      citation: "Napitupulu, L., & Tanaya, S. (2020, November 20). 3 reasons why women in fisheries matter for an inclusive economic recovery. WRI Indonesia.",
      url: "https://wri-indonesia.org/en/insights/3-reasons-why-women-fisheries-matter-inclusive-economic-recovery"
    },
    {
      citation: "Napitupulu, L., & Tanaya, S. (2023, October 31). Better care for locals and the ocean to make Indonesia's blue economy more viable. WRI Indonesia.",
      url: "https://wri-indonesia.org/en/insights/better-care-locals-and-ocean-make-indonesias-blue-economy-more-viable-0"
    },
    {
      citation: "Organisation for Economic Co-operation and Development. (2021). Sustainable ocean economy country diagnostics of Indonesia (Sustainable Ocean for All Series).",
      url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2021/04/sustainable-ocean-economy-country-diagnostics-of-indonesia_289b179e/9bc36234-en.pdf"
    },
    {
      citation: "Ravenry. (2025). Challenges and opportunities in Indonesian coastal communities. Ravenry."
    },
    {
      citation: "Santoso, A. (2025, October 18). Indonesia's MSMEs urged to adopt insurance for business resilience. Antara News.",
      url: "https://en.antaranews.com/news/386805/indonesias-msmes-urged-to-adopt-insurance-for-business-resilience"
    },
    {
      citation: "Satapornvanit, J. N. (2024, February 28). \"I am a woman fisher in Bitung!\"—A success story of Indonesian women working for change in Northern Sulawesi's fisheries [Blog post]. Medium.",
      url: "https://jigsznietess.medium.com/i-am-a-woman-fisher-in-bitung-301b6e2b38d3"
    },
    {
      citation: "Task Force 4 Food Security and Sustainable Agriculture. (2022). Strengthening sustainable small-scale aquaculture and fisheries through proper infrastructure and policy [Policy brief]. T20 Indonesia.",
      url: "https://www.t20indonesia.org/wp-content/uploads/2022/11/TF4_STRENGTHENING-SUSTAINABLE-SMALL-SCALE-AQUACULTURE-AND-FISHERIES-THROUGH-PROPER-INFRASTRUCTURE-AND-POLICY.pdf"
    },
    {
      citation: "Trenggono, S. W., Meilano, I., Latief, H., Simamora, D. C., Sabina, A., Arthatiani, F. Y., & Radiarta, I. N. (2025). Developing a marine and fisheries blue economy index for Indonesia: A comprehensive assessment framework. Sustainable Futures, 10, Article 101440.",
      url: "https://doi.org/10.1016/j.sftr.2025.101440"
    },
    {
      citation: "United Nations. (2023, January 7). Sunshine, sea, and sustainable tourism: Indonesian women entrepreneurs adapt to a changing world. UN News.",
      url: "https://news.un.org/en/story/2023/01/1132252"
    },
    {
      citation: "United Nations Development Programme. (2021, December 3). Fisherwomen in the fisherman's world? Improving access for women in Indonesian fisheries. UNDP.",
      url: "https://www.undp.org/indonesia/news/fisherwomen-fishermans-world-improving-access-women-indonesian-fisheries"
    },
    {
      citation: "World Bank. (2021). Oceans for prosperity: Reforms for a blue economy in Indonesia. World Bank."
    },
    {
      citation: "World Bank. (2025a, March 18). Indonesia integrated tourism: Improving livelihoods for thousands in Lake Toba and Lombok.",
      url: "https://www.worldbank.org/en/news/feature/2025/03/19/indonesia-integrated-tourism-improving-livelihoods-for-thousands-in-lake-toba-and-lombok"
    },
    {
      citation: "World Bank. (2025b). Indonesia tourism development project [Report].",
      url: "https://documents1.worldbank.org/curated/en/099072425144523471/pdf/BOSIB-bf2834a1-4b6b-454b-b006-89c9c8bbe9b6.pdf"
    },
    {
      citation: "World Bank. (2025c). Visitors welcome: Infrastructure and capacity building create jobs in Indonesia's tourism sector.",
      url: "https://www.worldbank.org/en/results/2025/04/15/visitors-welcome-infrastructure-and-capacity-building-create-jobs-in-indonesia-s-tourism-sector"
    },
    {
      citation: "Yayasan Konservasi Alam Nusantara. (2023). Women in fisheries. YKAN.",
      url: "https://www.ykan.or.id/en/program/oceans-program/sustainable-fisheries/women-in-fisheries/"
    }
  ];

  const interviews = [
    { name: "Deasy Pane", role: "Ministry of National Development Planning (Bappenas)", date: "July 1, 2026" },
    { name: "Ranggi Muharam", role: "Yayasan Konservasi Alam Nusantara (YKAN)", date: "July 2, 2026" },
    { name: "Nusamarin / Fishlog", role: "Fisheries Logistics Platform", date: "July 6, 2026" },
    { name: "Hari Kushardanto", role: "Vice President, Rare Indonesia", date: "July 7, 2026" },
    { name: "Maqbulatin Nuha", role: "CEO, Berikan Protein Initiative", date: "July 7, 2026" },
    { name: "Dr. Senia Febrica", role: "Research Associate, Ocean Justice and the Blue Economy", date: "July 7, 2026" }
  ];

  return (
    <div className="space-y-12 pb-16 max-w-5xl mx-auto">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-6">
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-indigo-700 uppercase block mb-2">
          Methodological Framework
        </span>
        <h1 className="text-3xl font-serif text-slate-900 font-light tracking-tight md:text-4xl">
          Research Methodology
        </h1>
        <p className="text-sm text-slate-500 max-w-3xl leading-relaxed mt-2 font-medium">
          A transparent accounting of our data triangulation process, combining rigorous primary interviews, secondary analysis, and AI-assisted data engineering.
        </p>
      </div>

      {/* Grid: Main Methodology Info and Side Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Columns (Overview & Chapters) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Overview Card */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-2xs">
            <div className="flex items-center gap-3 text-indigo-900">
              <div className="p-2 bg-indigo-50 rounded-lg">
                <BookOpen className="h-5 w-5 text-indigo-600" />
              </div>
              <h2 className="text-xl font-serif font-bold text-slate-800">
                Overview
              </h2>
            </div>
            <p className="text-sm text-slate-650 leading-relaxed font-medium">
              This research draws on a combination of primary and secondary methods to map Indonesia's blue economy and blue finance landscape. My approach paired direct stakeholder interviews with a structured review of policy documents, industry reports, peer-reviewed literature, and government data portals. The goal was to triangulate perspectives from government, NGOs, industry, academia, and coastal communities so that the findings would support diverse viewpoints.
            </p>
          </section>

          {/* Primary Research Section */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-2xs">
            <div className="flex items-center gap-3 text-sky-900">
              <div className="p-2 bg-sky-50 rounded-lg">
                <Users className="h-5 w-5 text-sky-600" />
              </div>
              <h2 className="text-xl font-serif font-bold text-slate-800">
                Primary Research
              </h2>
            </div>
            <p className="text-sm text-slate-650 leading-relaxed">
              I conducted a series of semi-structured interviews with stakeholders across the Indonesian blue economy, spanning government planning agencies, ocean conservation organizations, fisheries startups and MSMEs, and academic researchers. These conversations grounded my secondary research in on-the-ground realities, added color to gaps and acknowledged issues that reports did not capture, and helped advise where investment and partnership opportunities exist. Interviewees and their affiliations are listed at the end of this page.
            </p>
          </section>

          {/* Secondary Research Section */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-2xs">
            <div className="flex items-center gap-3 text-emerald-950">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <FileText className="h-5 w-5 text-emerald-600" />
              </div>
              <h2 className="text-xl font-serif font-bold text-slate-800">
                Secondary Research
              </h2>
            </div>
            <p className="text-sm text-slate-650 leading-relaxed">
              I reviewed an extensive body of secondary material, including national policy frameworks and roadmaps, multilateral and development-finance reports, industry analyses, peer-reviewed journal articles, and news reporting. I prioritized primary and authoritative sources, government ministries, development banks, and peer-reviewed publications.
            </p>
          </section>

          {/* Quantitative Data Collection Section */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-4 shadow-2xs">
            <div className="flex items-center gap-3 text-amber-950">
              <div className="p-2 bg-amber-50 rounded-lg">
                <Database className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-xl font-serif font-bold text-slate-800">
                Quantitative Data Collection
              </h2>
            </div>
            <p className="text-sm text-slate-650 leading-relaxed">
              I collected quantitative data from a range of public websites and government databases, including national statistical portals and ministry data releases. Several of these sources were published only in Indonesian, requiring translation before they could be integrated into the analysis.
            </p>

            <div className="bg-amber-50/50 border border-amber-200/60 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-amber-850">
                <ShieldAlert className="h-4.5 w-4.5 text-amber-700 shrink-0" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">Data Quality & Limitations</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                This process surfaced several data-quality limitations that shaped what I was able to use. Much of the ministry-published data did not identify a source beyond the ministry itself, making it difficult to verify how figures were originally derived. 
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                In some cases, individual data points were presented without a clear definition of what the metric represented or how it had been calculated; where I could not establish what a figure actually measured, I excluded it from the analysis rather than risk misinterpreting it. Attempts to locate the methodology behind specific data points were frequently blocked by access barriers. Therefore, the analysis relies on figures I was able to source and define with reasonable confidence.
              </p>
            </div>
          </section>

        </div>

        {/* Sidebar (AI Tools, Methodology stats) */}
        <div className="space-y-6">
          
          {/* AI Tools Card */}
          <div className="bg-indigo-950 text-indigo-100 rounded-2xl p-6 border border-indigo-900 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Cpu className="h-5 w-5" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Technology Layer</span>
            </div>
            <h3 className="text-lg font-serif font-bold text-white">
              Use of AI Assistance
            </h3>
            <p className="text-xs text-indigo-200 leading-relaxed">
              In the interest of transparency, this research was supported by Claude AI (Anthropic), primarily the Opus model, used as a tool under my direction. Specifically, I used it to:
            </p>

            <ul className="space-y-3.5 text-xs text-indigo-200/90 pt-2 border-t border-indigo-900">
              <li className="flex gap-2.5 items-start">
                <Languages className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Translate Documents</strong>: Translated documents and data from Indonesian to English, enabling work with original statistical publications and ministry releases.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <FileSpreadsheet className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Structure Research Notes</strong>: Consolidated and organized notes from reports and interviews into structured Excel workbooks.</span>
              </li>
              <li className="flex gap-2.5 items-start">
                <Quote className="h-4 w-4 text-indigo-300 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Strategic Advisor</strong>: Brainstormed data organization strategies and application within IIX's impact structures.</span>
              </li>
            </ul>

            <div className="bg-indigo-900/40 p-3.5 rounded-xl border border-indigo-800/60 text-xs text-indigo-200/90 leading-relaxed">
              I also used <strong className="text-white">Google NotebookLM</strong> to consolidate larger reports, allowing me to locate specific statistics and generate briefing materials for blog posts and short-form content.
            </div>

            <p className="text-[10px] text-indigo-300/80 leading-relaxed italic pt-1">
              All AI-assisted outputs were reviewed, verified, and edited by me. Analytical judgments, conclusions, and the selection and interpretation of sources are my own.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200 space-y-3.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">Methodology at a Glance</h4>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-mono font-bold block">INTERVIEWS</span>
                <span className="text-xl font-serif font-bold text-slate-800">6</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-400 font-mono font-bold block">SOURCES</span>
                <span className="text-xl font-serif font-bold text-slate-800">27</span>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/60">
              Covers national policy, spatial databases, development frameworks, and local socio-economic evaluations of Indonesian aquaculture, fisheries, and ecotourism.
            </div>
          </div>

        </div>

      </div>

      {/* Interviews Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-2xs">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-xl font-serif font-bold text-slate-800">
            Interviews
          </h2>
          <p className="text-xs text-slate-400 font-medium leading-relaxed mt-0.5">
            Treating personal communications as essential primary research grounding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {interviews.map((interview, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:border-indigo-100 hover:bg-indigo-50/10 transition-all space-y-1.5 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-800">{interview.name}</h4>
                <p className="text-xs text-slate-550 leading-relaxed font-medium">{interview.role}</p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-indigo-600 font-bold border-t border-slate-100/50 flex justify-between items-center">
                <span>CONVERSATION DATE</span>
                <span>{interview.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bibliography Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 space-y-6 shadow-2xs">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-xl font-serif font-bold text-slate-800">
            Bibliography / References
          </h2>
          <p className="text-xs text-slate-400 font-medium leading-relaxed mt-0.5">
            Authoritative documents, statistics, and papers consulted (APA 7th edition format).
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {references.map((ref, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4 hover:bg-slate-50/30 transition-colors px-1 rounded-lg">
              <span className="text-xs font-mono font-bold text-slate-400 mt-0.5 w-6 text-right shrink-0">
                [{idx + 1}]
              </span>
              <div className="space-y-1 text-xs text-slate-700 leading-relaxed flex-1">
                <p>{ref.citation}</p>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition-colors pt-0.5"
                  >
                    <span>View original source</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
