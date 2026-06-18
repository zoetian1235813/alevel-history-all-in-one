import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="flex flex-col lg:flex-row h-full w-full animate-in fade-in duration-500 ease-out">
      
      {/* Left Column: Primary Subject Focus */}
      <div className="w-full lg:w-2/3 lg:border-r border-[#1A1A1A] p-6 lg:p-10 flex flex-col justify-between shrink-0">
        <div className="space-y-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gray-500">Dashboard</p>
          <h1 className="text-[clamp(2.5rem,6vw,80px)] leading-[0.9] font-black tracking-tighter uppercase">
            THE EDEXCEL<br/>
            <span className="italic text-[#C44D32]">HISTORY</span><br/>
            HUB.
          </h1>
          <p className="max-w-md text-base leading-relaxed pt-6 font-sans font-light text-[#1A1A1A]">
            Your comprehensive guide to mastering Edexcel A-Level History. 
            Navigate through your chosen routes, access detailed notes, and practice with past papers.
          </p>
          <div className="pt-6">
            <Link 
              to="/promo" 
              className="inline-flex items-center gap-2 bg-[#C44D32] hover:bg-[#A33B24] text-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest transition-colors shadow-[4px_4px_0_0_#1A1A1A] border-2 border-[#1A1A1A]"
            >
              Watch Promo Video <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 mt-12 border-t border-[#1A1A1A]">
          <StatCard title="Topics Built" value="12" />
          <StatCard title="Papers Done" value="05" />
          <StatCard title="Study Hours" value="24" />
          <StatCard title="Target Score" value="A*" />
        </div>
      </div>

      {/* Right Column: Interactive Panels */}
      <div className="w-full lg:w-1/3 flex flex-col">
         {/* Top Section */}
        <div className="flex-1 p-6 lg:p-8 border-b border-[#1A1A1A] bg-[#FDFCFB] lg:border-b-0 lg:border-r-0 lg:bg-[#F4F1EE]">
           <h3 className="font-sans text-[10px] uppercase font-bold tracking-[0.2em] mb-6 flex justify-between items-center">
             Curriculum Maps
             <span className="w-2 h-2 bg-[#C44D32] rounded-full"></span>
           </h3>
           <div className="grid grid-cols-2 gap-8">
            <ModuleCard 
              num="01."
              title="Unit 1: Depth" 
              description="Deep dive into a specific historical period."
              href="/paper1"
            />
            <ModuleCard 
              num="02."
              title="Unit 2: Breadth" 
              description="Explore broad historical themes over an extended period."
              href="/paper2"
            />
            <ModuleCard 
              num="03."
              title="Unit 3: Themes" 
              description="Analyze aspects in depth and themes in breadth."
              href="/paper3"
            />
            <ModuleCard 
              num="04."
              title="Unit 4: Interpretations" 
              description="Evaluate historical interpretations and context."
              href="/paper4"
            />
            <ModuleCard 
              num="▶"
              title="Promo Video" 
              description="Watch the promotional video."
              href="/promo"
            />
            <ModuleCard 
              num="CIE"
              title="CIE History" 
              description="Explore the Cambridge Assessment 9489 Spec."
              href="/cie"
            />
           </div>
        </div>

        {/* Bottom Section */}
        <div className="flex-[1.5] p-6 lg:p-8 bg-[#1A1A1A] text-white flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-[10px] uppercase font-bold tracking-[0.2em] mb-6 text-gray-400">Your Study Progress</h3>
            <div className="space-y-6">
              <ProgressBar label="Unit 1: Depth" percentage={45} />
              <ProgressBar label="Unit 2: Breadth" percentage={12} />
              <ProgressBar label="Unit 3: Themes" percentage={0} />
              <ProgressBar label="Unit 4: Interpretations" percentage={0} />
            </div>
          </div>
          
          <button className="hidden lg:block w-full py-4 mt-8 border border-white font-sans text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-[#1A1A1A] transition-colors">
            Resume Lesson
          </button>
        </div>
      </div>

    </div>
  );
}

function StatCard({ title, value }: any) {
  return (
    <div className="w-full">
      <div className="text-[40px] font-black border-b-2 border-[#1A1A1A] mb-2">{value}</div>
      <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]">{title}</p>
    </div>
  );
}

function ModuleCard({ title, description, href, num }: any) {
  return (
    <Link 
      to={href} 
      className="block group"
    >
      <div className="text-[32px] font-black border-b-2 border-[#1A1A1A] mb-2 group-hover:text-[#C44D32] transition-colors">{num}</div>
      <p className="font-sans text-[10px] uppercase font-bold tracking-widest leading-tight">{title}</p>
      <p className="text-xs mt-2 italic font-serif leading-relaxed text-gray-700">{description}</p>
    </Link>
  );
}

function ProgressBar({ label, percentage }: { label: string, percentage: number }) {
  return (
    <div className="relative">
      <div className="flex mb-2 items-center justify-between text-[11px]">
        <span className="font-sans font-bold uppercase tracking-widest text-gray-300">{label}</span>
        <span className="font-sans font-bold">{percentage}%</span>
      </div>
      <div className="overflow-hidden h-1.5 text-xs flex bg-gray-800">
        <div style={{ width: `${percentage}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#C44D32] transition-all duration-1000 ease-out"></div>
      </div>
    </div>
  );
}

